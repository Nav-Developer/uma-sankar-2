import { Readable } from "node:stream";
import { google } from "googleapis";
import { siteConfig } from "@/data/site";

const BOOKINGS_TAB_NAME = "Bookings";
const SHEET_HEADERS = [
  "Timestamp (IST)",
  "Session Type",
  "Topic",
  "Language",
  "Name",
  "Preferred Time",
  "City",
  "Email",
  "Question",
  "Receipt Link",
  "Status",
  "Receipt Preview",
];

export interface GoogleBookingRecord {
  bookingId: string;
  sessionTypeLabel: string;
  sessionFee: string;
  topic: string;
  language: string;
  name: string;
  preferredTime: string;
  city: string;
  email: string;
  question: string;
}

interface GoogleEnvConfig {
  clientId: string;
  clientSecret: string;
  refreshToken: string;
  driveFolderId: string;
  sheetId: string;
  ownerEmail: string;
  senderEmail: string;
}

function getGoogleEnv(): GoogleEnvConfig {
  const missing: string[] = [];
  const read = (key: string): string => {
    const val = process.env[key]?.trim() ?? "";
    if (!val) missing.push(key);
    return val;
  };

  const config: GoogleEnvConfig = {
    clientId: read("GOOGLE_CLIENT_ID"),
    clientSecret: read("GOOGLE_CLIENT_SECRET"),
    refreshToken: read("GOOGLE_REFRESH_TOKEN"),
    driveFolderId: read("GOOGLE_DRIVE_FOLDER_ID"),
    sheetId: read("GOOGLE_SHEET_ID"),
    ownerEmail: read("OWNER_EMAIL"),
    senderEmail: read("SENDER_EMAIL"),
  };

  if (missing.length > 0) {
    throw new Error(
      `Missing required Google API environment variables: ${missing.join(", ")}`,
    );
  }

  return config;
}

function createGoogleClients(env: GoogleEnvConfig) {
  const auth = new google.auth.OAuth2(env.clientId, env.clientSecret);
  auth.setCredentials({ refresh_token: env.refreshToken });

  return {
    drive: google.drive({ version: "v3", auth }),
    sheets: google.sheets({ version: "v4", auth }),
    gmail: google.gmail({ version: "v1", auth }),
  };
}

function sanitizeFileSegment(value: string): string {
  const cleaned = value
    .trim()
    .replace(/[^a-zA-Z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "");
  return cleaned.slice(0, 60) || "Guest";
}

function formatIstTimestamp(date: Date): string {
  return new Intl.DateTimeFormat("en-IN", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "short",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: true,
  }).format(date);
}

function escapeHtml(text: string): string {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function encodeSubjectHeader(subject: string): string {
  // Keep pure ASCII subjects unencoded for better inbox placement
  if (/^[\x20-\x7E]+$/.test(subject)) {
    return subject;
  }
  return `=?UTF-8?B?${Buffer.from(subject, "utf8").toString("base64")}?=`;
}

function buildRawEmail(params: {
  from: string;
  to: string;
  subject: string;
  text: string;
  html: string;
  replyTo?: string;
}): string {
  const boundary = `----=_Part_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
  const headers = [
    `From: ${params.from}`,
    `To: ${params.to}`,
    params.replyTo ? `Reply-To: ${params.replyTo}` : null,
    `Subject: ${encodeSubjectHeader(params.subject)}`,
    "MIME-Version: 1.0",
    `Content-Type: multipart/alternative; boundary="${boundary}"`,
  ]
    .filter((line): line is string => line !== null)
    .join("\r\n");

  const textBase64 = (
    Buffer.from(params.text, "utf8")
      .toString("base64")
      .match(/.{1,76}/g) ?? []
  ).join("\r\n");

  const textPart = [
    `--${boundary}`,
    'Content-Type: text/plain; charset="UTF-8"',
    "Content-Transfer-Encoding: base64",
    "",
    textBase64,
  ].join("\r\n");

  const htmlBase64 = (
    Buffer.from(params.html, "utf8")
      .toString("base64")
      .match(/.{1,76}/g) ?? []
  ).join("\r\n");

  const htmlPart = [
    `--${boundary}`,
    'Content-Type: text/html; charset="UTF-8"',
    "Content-Transfer-Encoding: base64",
    "",
    htmlBase64,
    `--${boundary}--`,
  ].join("\r\n");

  const message = `${headers}\r\n\r\n${textPart}\r\n\r\n${htmlPart}`;

  return Buffer.from(message, "utf8")
    .toString("base64")
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/g, "");
}

/**
 * Uploads the payment receipt to Google Drive and makes it viewable via link.
 */
export async function uploadReceiptToDrive(params: {
  bookerName: string;
  fileBuffer: Buffer;
  mimeType: string;
  extension: string;
}): Promise<{ fileId: string; fileName: string; webViewLink: string }> {
  const env = getGoogleEnv();
  const { drive } = createGoogleClients(env);

  const safeName = sanitizeFileSegment(params.bookerName);
  const timestamp = Date.now();
  const cleanExt = params.extension.replace(/^\./, "").toLowerCase() || "bin";
  const fileName = `${safeName}_${timestamp}.${cleanExt}`;

  const createRes = await drive.files.create({
    requestBody: {
      name: fileName,
      parents: [env.driveFolderId],
    },
    media: {
      mimeType: params.mimeType,
      body: Readable.from(params.fileBuffer),
    },
    fields: "id, name, webViewLink",
    supportsAllDrives: true,
  });

  const fileId = createRes.data.id;
  if (!fileId) {
    throw new Error("Google Drive did not return a file ID.");
  }

  await drive.permissions.create({
    fileId,
    requestBody: {
      role: "reader",
      type: "anyone",
    },
    supportsAllDrives: true,
  });

  const webViewLink =
    createRes.data.webViewLink ||
    `https://drive.google.com/file/d/${fileId}/view`;

  return {
    fileId,
    fileName: createRes.data.name || fileName,
    webViewLink,
  };
}

/**
 * Ensures the "Bookings" tab and header row exist in the configured Google Sheet.
 */
export async function ensureBookingsSheetReady(): Promise<
  number | undefined
> {
  const env = getGoogleEnv();
  const { sheets } = createGoogleClients(env);

  const meta = await sheets.spreadsheets.get({
    spreadsheetId: env.sheetId,
    fields: "sheets.properties(sheetId,title)",
  });

  const existingSheet = (meta.data.sheets ?? []).find(
    (s) => s.properties?.title === BOOKINGS_TAB_NAME,
  );

  let bookingsSheetId = existingSheet?.properties?.sheetId;

  if (!existingSheet) {
    const addRes = await sheets.spreadsheets.batchUpdate({
      spreadsheetId: env.sheetId,
      requestBody: {
        requests: [
          {
            addSheet: {
              properties: {
                title: BOOKINGS_TAB_NAME,
                gridProperties: { frozenRowCount: 1 },
              },
            },
          },
        ],
      },
    });
    bookingsSheetId = addRes.data.replies?.[0]?.addSheet?.properties?.sheetId;
  }

  const headerRes = await sheets.spreadsheets.values.get({
    spreadsheetId: env.sheetId,
    range: `${BOOKINGS_TAB_NAME}!A1:L1`,
  });

  const firstRow = headerRes.data.values?.[0] ?? [];
  const hasHeaders =
    firstRow.length >= SHEET_HEADERS.length &&
    SHEET_HEADERS.every((h, idx) => firstRow[idx] === h);

  if (!hasHeaders) {
    await sheets.spreadsheets.values.update({
      spreadsheetId: env.sheetId,
      range: `${BOOKINGS_TAB_NAME}!A1:L1`,
      valueInputOption: "USER_ENTERED",
      requestBody: {
        values: [SHEET_HEADERS],
      },
    });

    if (typeof bookingsSheetId === "number") {
      const columnWidths = [
        175, 190, 175, 130, 150, 175, 140, 210, 220, 220, 100, 120,
      ];
      await sheets.spreadsheets.batchUpdate({
        spreadsheetId: env.sheetId,
        requestBody: {
          requests: [
            {
              updateSheetProperties: {
                properties: {
                  sheetId: bookingsSheetId,
                  gridProperties: { frozenRowCount: 1 },
                },
                fields: "gridProperties.frozenRowCount",
              },
            },
            {
              repeatCell: {
                range: {
                  sheetId: bookingsSheetId,
                  startRowIndex: 0,
                  endRowIndex: 1,
                  startColumnIndex: 0,
                  endColumnIndex: SHEET_HEADERS.length,
                },
                cell: {
                  userEnteredFormat: {
                    backgroundColor: { red: 0.02, green: 0.043, blue: 0.118 },
                    textFormat: {
                      foregroundColor: { red: 1, green: 1, blue: 1 },
                      bold: true,
                    },
                    verticalAlignment: "MIDDLE",
                  },
                },
                fields:
                  "userEnteredFormat(backgroundColor,textFormat,verticalAlignment)",
              },
            },
            ...columnWidths.map((pixelSize, colIdx) => ({
              updateDimensionProperties: {
                range: {
                  sheetId: bookingsSheetId,
                  dimension: "COLUMNS",
                  startIndex: colIdx,
                  endIndex: colIdx + 1,
                },
                properties: { pixelSize },
                fields: "pixelSize",
              },
            })),
          ],
        },
      });
    }
  }

  return bookingsSheetId ?? undefined;
}

/**
 * Ensures the "Bookings" sheet tab and header row exist, then appends one booking row.
 */
export async function appendBookingToSheet(
  record: GoogleBookingRecord,
  receipt: { webViewLink: string; fileId: string; isImage: boolean },
): Promise<{ timestampIst: string }> {
  const env = getGoogleEnv();
  const { sheets } = createGoogleClients(env);

  const bookingsSheetId = await ensureBookingsSheetReady();

  const timestampIst = formatIstTimestamp(new Date());
  const previewFormula = receipt.isImage
    ? `=IMAGE("https://drive.google.com/uc?export=view&id=${receipt.fileId}")`
    : "PDF Receipt";

  const appendRes = await sheets.spreadsheets.values.append({
    spreadsheetId: env.sheetId,
    range: `${BOOKINGS_TAB_NAME}!A:L`,
    valueInputOption: "USER_ENTERED",
    insertDataOption: "INSERT_ROWS",
    requestBody: {
      values: [
        [
          timestampIst,
          record.sessionTypeLabel,
          record.topic,
          record.language,
          record.name,
          record.preferredTime,
          record.city,
          record.email,
          record.question || "—",
          receipt.webViewLink,
          "Pending",
          previewFormula,
        ],
      ],
    },
  });

  // Explicitly reset data row styling so it does not inherit the dark header fill
  const updatedRange = appendRes.data.updates?.updatedRange ?? "";
  const rowMatch = updatedRange.match(/![A-Z]+(\d+):/);
  const rowNumber = rowMatch ? Number(rowMatch[1]) : NaN;

  if (typeof bookingsSheetId === "number" && Number.isInteger(rowNumber) && rowNumber >= 2) {
    const startRowIndex = rowNumber - 1;
    const isAltRow = rowNumber % 2 === 1;
    const rowBg = isAltRow
      ? { red: 0.969, green: 0.976, blue: 0.992 }
      : { red: 1, green: 1, blue: 1 };

    await sheets.spreadsheets.batchUpdate({
      spreadsheetId: env.sheetId,
      requestBody: {
        requests: [
          {
            repeatCell: {
              range: {
                sheetId: bookingsSheetId,
                startRowIndex,
                endRowIndex: startRowIndex + 1,
                startColumnIndex: 0,
                endColumnIndex: SHEET_HEADERS.length,
              },
              cell: {
                userEnteredFormat: {
                  backgroundColor: rowBg,
                  textFormat: {
                    foregroundColor: { red: 0.02, green: 0.043, blue: 0.118 },
                    bold: false,
                  },
                  verticalAlignment: "MIDDLE",
                  wrapStrategy: "WRAP",
                },
              },
              fields:
                "userEnteredFormat(backgroundColor,textFormat,verticalAlignment,wrapStrategy)",
            },
          },
          {
            updateDimensionProperties: {
              range: {
                sheetId: bookingsSheetId,
                dimension: "ROWS",
                startIndex: startRowIndex,
                endIndex: startRowIndex + 1,
              },
              properties: { pixelSize: 56 },
              fields: "pixelSize",
            },
          },
        ],
      },
    });
  }

  return { timestampIst };
}

function renderSummaryRows(
  record: GoogleBookingRecord,
  timestampIst: string,
  receiptLink?: string,
): string {
  const rows: Array<[string, string, boolean?]> = [
    ["Booking Reference", record.bookingId],
    ["Submitted (IST)", timestampIst],
    ["Session Type", `${record.sessionTypeLabel} (${record.sessionFee})`],
    ["Topic", record.topic],
    ["Preferred Language", record.language],
    ["Preferred Time", record.preferredTime],
    ["Name", record.name],
    ["City / Town", record.city],
    ["Email", record.email],
    ["Question", record.question || "—"],
  ];

  const htmlRows = rows
    .map(
      ([label, value]) => `
      <tr>
        <td style="padding:10px 14px;border-bottom:1px solid #e2e8f0;color:#475569;font-size:13px;font-weight:600;width:38%;vertical-align:top;">${escapeHtml(label)}</td>
        <td style="padding:10px 14px;border-bottom:1px solid #e2e8f0;color:#050b1e;font-size:14px;vertical-align:top;">${escapeHtml(value)}</td>
      </tr>`,
    )
    .join("");

  const receiptRow = receiptLink
    ? `
      <tr>
        <td style="padding:10px 14px;color:#475569;font-size:13px;font-weight:600;width:38%;vertical-align:top;">Payment Receipt</td>
        <td style="padding:10px 14px;font-size:14px;vertical-align:top;">
          <a href="${escapeHtml(receiptLink)}" target="_blank" rel="noopener noreferrer" style="color:#050b1e;font-weight:700;text-decoration:underline;">View Uploaded Receipt</a>
        </td>
      </tr>`
    : "";

  return `
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border:1px solid #cbd5e1;border-radius:12px;border-collapse:separate;overflow:hidden;background:#ffffff;margin:20px 0;">
      ${htmlRows}
      ${receiptRow}
    </table>
  `;
}

function buildBookerConfirmationText(
  record: GoogleBookingRecord,
  timestampIst: string,
): string {
  return [
    `Congratulations, ${record.name}!`,
    "",
    "Your 1:1 session booking form and payment receipt have been submitted.",
    "Soon after we review and verify your payment, we will confirm and set your session time.",
    "",
    `Booking Reference: ${record.bookingId}`,
    `Submitted (IST): ${timestampIst}`,
    `Session Type: ${record.sessionTypeLabel} (${record.sessionFee})`,
    `Topic: ${record.topic}`,
    `Preferred Language: ${record.language}`,
    `Preferred Time: ${record.preferredTime}`,
    `City / Town: ${record.city}`,
    `Question: ${record.question || "-"}`,
    "",
    `If you have any questions, reply to this email or write to ${siteConfig.contact.email}.`,
    `-- ${siteConfig.brand.wordmark}`,
  ].join("\n");
}

function buildBookerConfirmationHtml(
  record: GoogleBookingRecord,
  timestampIst: string,
): string {
  return `<!DOCTYPE html>
<html lang="en">
<body style="margin:0;padding:20px;background:#ffffff;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color:#050b1e;">
  <div style="max-width:580px;margin:0 auto;">
    <h2 style="margin:0 0 12px;font-size:20px;color:#050b1e;">Congratulations, ${escapeHtml(record.name)}!</h2>
    <p style="margin:0 0 12px;font-size:15px;line-height:1.6;color:#1e293b;">
      Your 1:1 session booking form and payment receipt have been submitted successfully.
    </p>
    <p style="margin:0 0 16px;font-size:15px;line-height:1.6;color:#1e293b;">
      Soon after we review and verify your payment, we will confirm and set your session time. Stay calm — you will receive a reply from us shortly.
    </p>

    ${renderSummaryRows(record, timestampIst)}

    <p style="margin:16px 0 0;font-size:14px;line-height:1.6;color:#475569;">
      Warm regards,<br/>
      <strong>${escapeHtml(siteConfig.brand.wordmark)}</strong><br/>
      <a href="mailto:${escapeHtml(siteConfig.contact.email)}" style="color:#050b1e;">${escapeHtml(siteConfig.contact.email)}</a>
    </p>
  </div>
</body>
</html>`;
}

function buildOwnerAlertText(
  record: GoogleBookingRecord,
  timestampIst: string,
  receiptLink: string,
): string {
  return [
    `New 1:1 Session Booking: ${record.name}`,
    "",
    `Booking Reference: ${record.bookingId}`,
    `Submitted (IST): ${timestampIst}`,
    `Session Type: ${record.sessionTypeLabel} (${record.sessionFee})`,
    `Topic: ${record.topic}`,
    `Language: ${record.language}`,
    `Preferred Time: ${record.preferredTime}`,
    `Name: ${record.name}`,
    `City / Town: ${record.city}`,
    `Email: ${record.email}`,
    `Question: ${record.question || "-"}`,
    `Receipt Link: ${receiptLink}`,
  ].join("\n");
}

function buildOwnerAlertHtml(
  record: GoogleBookingRecord,
  timestampIst: string,
  receiptLink: string,
): string {
  return `<!DOCTYPE html>
<html lang="en">
<body style="margin:0;padding:24px;background:#eef1f8;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color:#050b1e;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;margin:0 auto;background:#ffffff;border-radius:20px;overflow:hidden;border:1px solid #cbd5e1;">
    <tr>
      <td style="background:#050b1e;padding:24px 32px;color:#ffffff;">
        <p style="margin:0;font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#c9d6f5;">New 1:1 Session Request</p>
        <h1 style="margin:8px 0 0;font-size:24px;line-height:1.2;font-weight:700;color:#ffffff;">${escapeHtml(record.name)} · ${escapeHtml(record.sessionTypeLabel)}</h1>
      </td>
    </tr>
    <tr>
      <td style="padding:28px 32px;">
        <p style="margin:0 0 12px;font-size:14px;line-height:1.6;color:#1e293b;">
          A new booking was submitted and logged to your <strong>Bookings</strong> Google Sheet with status <strong>Pending</strong>.
        </p>

        ${renderSummaryRows(record, timestampIst, receiptLink)}

        <p style="margin:18px 0 0;">
          <a href="${escapeHtml(receiptLink)}" target="_blank" rel="noopener noreferrer" style="display:inline-block;background:#050b1e;color:#ffffff;padding:12px 22px;border-radius:999px;font-size:13px;font-weight:700;text-decoration:none;">Open Payment Receipt in Drive</a>
        </p>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

/**
 * Sends confirmation email to the booker and alert email to the owner via Gmail API.
 */
export async function sendBookingEmails(params: {
  record: GoogleBookingRecord;
  timestampIst: string;
  receiptLink: string;
}): Promise<void> {
  const env = getGoogleEnv();
  const { gmail } = createGoogleClients(env);
  const senderHeader = `${siteConfig.brand.wordmark} <${env.senderEmail}>`;

  const bookerRecipient = params.record.email;
  const ownerRecipient = env.ownerEmail;

  const bookerRaw = buildRawEmail({
    from: senderHeader,
    to: bookerRecipient,
    replyTo: ownerRecipient,
    subject: `1:1 Session Form Submitted - ${params.record.sessionTypeLabel}`,
    text: buildBookerConfirmationText(params.record, params.timestampIst),
    html: buildBookerConfirmationHtml(params.record, params.timestampIst),
  });

  const ownerRaw = buildRawEmail({
    from: senderHeader,
    to: ownerRecipient,
    replyTo: params.record.email,
    subject: `New Booking Alert: ${params.record.name} (${params.record.sessionTypeLabel})`,
    text: buildOwnerAlertText(
      params.record,
      params.timestampIst,
      params.receiptLink,
    ),
    html: buildOwnerAlertHtml(
      params.record,
      params.timestampIst,
      params.receiptLink,
    ),
  });

  const bookerRes = await gmail.users.messages.send({
    userId: "me",
    requestBody: { raw: bookerRaw },
  });

  const ownerRes = await gmail.users.messages.send({
    userId: "me",
    requestBody: { raw: ownerRaw },
  });

  console.info("Booking emails sent via Gmail API:", {
    bookerRecipient,
    bookerMessageId: bookerRes.data.id,
    ownerRecipient,
    ownerMessageId: ownerRes.data.id,
  });
}
