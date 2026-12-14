import {
  SessionLanguage,
  SessionMode,
  SessionTopic,
  siteConfig,
  TimeSlot,
} from "@/data/site";

export interface BookingPayload {
  name: string;
  address: string;
  email: string;
  mode: SessionMode;
  topic?: SessionTopic;
  language?: SessionLanguage;
  timeSlot?: TimeSlot;
  notes?: string;
  attachmentName?: string;
  bookingId?: string;
}

export interface BookingSubmissionResult {
  mailtoUrl: string;
  formattedMessage: string;
  bookingId?: string;
  attachmentName?: string;
}

/**
 * Builds the email booking link and formatted summary from a structured session request.
 */
export function prepareSessionBooking(
  payload: BookingPayload,
): BookingSubmissionResult {
  const tier = siteConfig.sessions.tiers.find((t) => t.id === payload.mode);
  const modeLabel = tier
    ? `${tier.title} (${tier.price} · ${tier.duration})`
    : payload.mode === "offline"
      ? "Offline 1:1 Session (₹999 · 60 min face-to-face)"
      : "Online 1:1 Session (₹599 · 45 min video call)";

  const lines = [
    `Thank you, ${payload.name.trim() || "there"}!`,
    "",
    "We have received your 1:1 session booking and payment receipt.",
    "We will check your payment and details, and reach out to you soon.",
    "",
    payload.bookingId ? `• Booking Ref: ${payload.bookingId}` : null,
    `• Name: ${payload.name.trim() || "—"}`,
    `• Email: ${payload.email.trim() || "—"}`,
    `• City / Place: ${payload.address.trim() || "—"}`,
    `• Session: ${modeLabel}`,
    payload.topic ? `• Topic: ${payload.topic}` : null,
    payload.language ? `• Preferred Language: ${payload.language}` : null,
    payload.timeSlot ? `• Preferred Time: ${payload.timeSlot}` : null,
    payload.attachmentName
      ? `• Payment Attachment: ${payload.attachmentName}`
      : null,
    payload.notes?.trim() ? `• Question / Note: ${payload.notes.trim()}` : null,
    "",
    `Thanks — ${siteConfig.brand.wordmark} (${siteConfig.contact.email})`,
  ].filter((line): line is string => line !== null);

  const formattedMessage = lines.join("\n");
  const encodedText = encodeURIComponent(formattedMessage);

  const mailSubject = encodeURIComponent(
    `1:1 Session Request — ${payload.name.trim()} (${modeLabel})`,
  );
  const mailtoUrl = `mailto:${siteConfig.contact.email}?subject=${mailSubject}&body=${encodedText}`;

  return {
    mailtoUrl,
    formattedMessage,
    bookingId: payload.bookingId,
    attachmentName: payload.attachmentName,
  };
}
