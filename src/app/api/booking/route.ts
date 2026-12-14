import path from "node:path";
import { randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import { siteConfig } from "@/data/site";
import {
  appendBookingToSheet,
  sendBookingEmails,
  uploadReceiptToDrive,
} from "@/lib/google";
import { checkBookingRateLimit, getClientIp } from "@/lib/rateLimit";
import { saveBookingToSupabase } from "@/lib/supabase";

export const runtime = "nodejs";

const MAX_FILE_BYTES = 10 * 1024 * 1024; // 10 MB
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const ALLOWED_EXTENSIONS = new Set([".jpg", ".jpeg", ".png", ".webp", ".pdf"]);
const ALLOWED_MIME_TYPES = new Set([
  "image/jpeg",
  "image/jpg",
  "image/png",
  "image/webp",
  "application/pdf",
]);

function detectFileSignature(
  buffer: Buffer,
): "jpg" | "png" | "webp" | "pdf" | null {
  if (buffer.length < 12) return null;

  // JPEG: FF D8 FF
  if (buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff) {
    return "jpg";
  }

  // PNG: 89 50 4E 47 0D 0A 1A 0A
  if (
    buffer[0] === 0x89 &&
    buffer[1] === 0x50 &&
    buffer[2] === 0x4e &&
    buffer[3] === 0x47
  ) {
    return "png";
  }

  // WEBP: "RIFF" .... "WEBP"
  if (
    buffer.subarray(0, 4).toString("ascii") === "RIFF" &&
    buffer.subarray(8, 12).toString("ascii") === "WEBP"
  ) {
    return "webp";
  }

  // PDF: "%PDF-"
  if (buffer.subarray(0, 5).toString("ascii") === "%PDF-") {
    return "pdf";
  }

  return null;
}

function resolveMimeAndExt(
  file: File,
  detected: "jpg" | "png" | "webp" | "pdf",
): { mimeType: string; extension: string } {
  const mimeMap = {
    jpg: "image/jpeg",
    png: "image/png",
    webp: "image/webp",
    pdf: "application/pdf",
  } as const;

  const rawExt = path.extname(file.name).toLowerCase();
  const extension = ALLOWED_EXTENSIONS.has(rawExt)
    ? rawExt.replace(/^\./, "")
    : detected;

  return {
    mimeType: mimeMap[detected],
    extension,
  };
}

export async function POST(req: Request) {
  const ip = getClientIp(req);
  const rate = checkBookingRateLimit(ip);
  if (!rate.allowed) {
    return NextResponse.json(
      {
        ok: false,
        error: "Too many booking attempts. Please wait a few minutes and try again.",
      },
      {
        status: 429,
        headers: { "Retry-After": String(rate.retryAfterSeconds) },
      },
    );
  }

  try {
    const formData = await req.formData();

    // Hidden honeypot check against automated spam bots
    const honeypot = String(formData.get("hp_confirm") ?? "").trim();
    if (honeypot.length > 0) {
      console.warn(`Blocked spam booking submission via honeypot from IP ${ip}`);
      return NextResponse.json(
        { ok: false, error: "Unable to process booking request." },
        { status: 400 },
      );
    }

    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const address = String(formData.get("address") ?? "").trim();
    const mode = String(formData.get("mode") ?? "").trim();
    const topic = String(formData.get("topic") ?? "").trim();
    const language = String(formData.get("language") ?? "").trim();
    const timeSlot = String(formData.get("timeSlot") ?? "").trim();
    const notes = String(formData.get("notes") ?? "").trim();
    const paymentProof = formData.get("paymentProof");

    if (name.length < 2 || name.length > 100) {
      return NextResponse.json(
        { ok: false, error: "Please enter a valid name (2–100 characters)." },
        { status: 400 },
      );
    }

    if (address.length < 2 || address.length > 100) {
      return NextResponse.json(
        { ok: false, error: "Please enter your city or town." },
        { status: 400 },
      );
    }

    if (email.length > 254 || !EMAIL_REGEX.test(email)) {
      return NextResponse.json(
        { ok: false, error: "Please enter a valid email address." },
        { status: 400 },
      );
    }

    if (notes.length > 2000) {
      return NextResponse.json(
        { ok: false, error: "Question note must be 2000 characters or fewer." },
        { status: 400 },
      );
    }

    const tier = siteConfig.sessions.tiers.find((t) => t.id === mode);
    if (!tier) {
      return NextResponse.json(
        { ok: false, error: "Invalid session format selected." },
        { status: 400 },
      );
    }

    if (!siteConfig.booking.topics.includes(topic as (typeof siteConfig.booking.topics)[number])) {
      return NextResponse.json(
        { ok: false, error: "Invalid topic selected." },
        { status: 400 },
      );
    }

    if (!siteConfig.booking.languages.includes(language as (typeof siteConfig.booking.languages)[number])) {
      return NextResponse.json(
        { ok: false, error: "Invalid language selected." },
        { status: 400 },
      );
    }

    if (!siteConfig.booking.timeSlots.includes(timeSlot as (typeof siteConfig.booking.timeSlots)[number])) {
      return NextResponse.json(
        { ok: false, error: "Invalid preferred time slot selected." },
        { status: 400 },
      );
    }

    if (!(paymentProof instanceof File) || paymentProof.size === 0) {
      return NextResponse.json(
        {
          ok: false,
          error: "Payment screenshot or receipt attachment is required.",
        },
        { status: 400 },
      );
    }

    if (paymentProof.size > MAX_FILE_BYTES) {
      return NextResponse.json(
        { ok: false, error: "Attachment must be 10 MB or smaller." },
        { status: 400 },
      );
    }

    const rawExt = path.extname(paymentProof.name).toLowerCase();
    const hasAllowedExt = rawExt === "" || ALLOWED_EXTENSIONS.has(rawExt);
    const hasAllowedMime =
      paymentProof.type === "" || ALLOWED_MIME_TYPES.has(paymentProof.type);

    if (!hasAllowedExt || !hasAllowedMime) {
      return NextResponse.json(
        {
          ok: false,
          error: "Please upload a JPG, PNG, WEBP image or PDF receipt.",
        },
        { status: 400 },
      );
    }

    const fileBuffer = Buffer.from(await paymentProof.arrayBuffer());
    const detectedType = detectFileSignature(fileBuffer);
    if (!detectedType) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Unsupported or corrupted file. Please upload a valid JPG, PNG, WEBP, or PDF receipt.",
        },
        { status: 400 },
      );
    }

    const { mimeType, extension } = resolveMimeAndExt(
      paymentProof,
      detectedType,
    );
    const bookingId = `BK-${Date.now()}-${randomUUID().slice(0, 6).toUpperCase()}`;
    const sessionTypeLabel = `${tier.title} - ${
      tier.id === "online" ? "45 min" : "60 min"
    }`;

    // 1. Upload receipt to Google Drive
    let driveResult: { fileId: string; fileName: string; webViewLink: string };
    try {
      driveResult = await uploadReceiptToDrive({
        bookerName: name,
        fileBuffer,
        mimeType,
        extension,
      });
    } catch (error) {
      console.error("Google Drive receipt upload failed:", error);
      return NextResponse.json(
        {
          ok: false,
          error:
            "Could not upload your payment receipt right now. Please try again shortly.",
        },
        { status: 500 },
      );
    }

    const bookingRecord = {
      bookingId,
      sessionTypeLabel,
      sessionFee: tier.price,
      topic,
      language,
      name,
      preferredTime: timeSlot,
      city: address,
      email,
      question: notes,
    };

    // 2. Append row to Google Sheet ("Bookings")
    let timestampIst: string;
    try {
      const sheetResult = await appendBookingToSheet(bookingRecord, {
        webViewLink: driveResult.webViewLink,
        fileId: driveResult.fileId,
        isImage: detectedType !== "pdf",
      });
      timestampIst = sheetResult.timestampIst;
    } catch (error) {
      console.error("Google Sheets append failed:", error);
      return NextResponse.json(
        {
          ok: false,
          error:
            "Could not record your booking in our schedule sheet. Please try again shortly.",
        },
        { status: 500 },
      );
    }

    // 3. Persist booking record in Supabase when configured
    let dbSaved = false;
    try {
      const supabaseResult = await saveBookingToSupabase({
        bookingRef: bookingId,
        submittedIst: timestampIst,
        sessionMode: tier.id,
        sessionTypeLabel,
        sessionFee: tier.price,
        topic,
        language,
        name,
        preferredTime: timeSlot,
        city: address,
        email,
        question: notes,
        receiptLink: driveResult.webViewLink,
        receiptFileId: driveResult.fileId,
        receiptFileName: driveResult.fileName,
        mimeType,
        sizeBytes: paymentProof.size,
        fileBuffer,
      });
      dbSaved = supabaseResult.saved;
    } catch (error) {
      console.error("Supabase booking insert failed:", error);
      return NextResponse.json(
        {
          ok: false,
          error:
            "Could not save your booking record to the database. Please try again shortly.",
        },
        { status: 500 },
      );
    }

    // 4. Send confirmation + owner alert emails via Gmail API (only after Drive, Sheet & DB succeed)
    try {
      await sendBookingEmails({
        record: bookingRecord,
        timestampIst,
        receiptLink: driveResult.webViewLink,
      });
    } catch (error) {
      console.error("Gmail API notification failed:", error);
      return NextResponse.json(
        {
          ok: false,
          error:
            "Your booking was recorded, but we could not send the confirmation email. Please email elevatewithumasankar@gmail.com with your booking reference.",
        },
        { status: 500 },
      );
    }

    return NextResponse.json(
      {
        ok: true,
        bookingId,
        attachmentName: driveResult.fileName,
        receiptLink: driveResult.webViewLink,
        dbSaved,
      },
      { status: 201 },
    );
  } catch (error) {
    console.error("Unexpected booking submission error:", error);
    return NextResponse.json(
      {
        ok: false,
        error: "Unable to process your booking right now. Please try again.",
      },
      { status: 500 },
    );
  }
}
