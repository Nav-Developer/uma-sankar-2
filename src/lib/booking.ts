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
  phone: string;
  mode: SessionMode;
  topic?: SessionTopic;
  language?: SessionLanguage;
  timeSlot?: TimeSlot;
  notes?: string;
}

export interface BookingSubmissionResult {
  whatsappUrl: string;
  mailtoUrl: string;
  formattedMessage: string;
}

/**
 * Builds the WhatsApp and email booking links from a structured session request.
 */
export function prepareSessionBooking(
  payload: BookingPayload,
): BookingSubmissionResult {
  const tier = siteConfig.sessions.tiers.find((t) => t.id === payload.mode);
  const modeLabel = tier
    ? `${tier.title} (${tier.price})`
    : payload.mode === "offline"
      ? "Offline 1:1 Session (₹999)"
      : "Online 1:1 Session (₹599)";

  const lines = [
    `Hello ${siteConfig.brand.wordmark},`,
    "",
    "I would like to book a 1:1 session.",
    `• Name: ${payload.name.trim() || "—"}`,
    `• Phone: ${payload.phone.trim() || "—"}`,
    `• City / Place: ${payload.address.trim() || "—"}`,
    `• Session: ${modeLabel}`,
    payload.topic ? `• Topic: ${payload.topic}` : null,
    payload.language ? `• Preferred Language: ${payload.language}` : null,
    payload.timeSlot ? `• Preferred Time: ${payload.timeSlot}` : null,
    payload.notes?.trim() ? `• Question / Note: ${payload.notes.trim()}` : null,
    "",
    "Please let me know an available slot.",
  ].filter((line): line is string => line !== null);

  const formattedMessage = lines.join("\n");
  const encodedText = encodeURIComponent(formattedMessage);
  const whatsappUrl = `https://wa.me/${siteConfig.contact.whatsappDigits}?text=${encodedText}`;

  const mailSubject = encodeURIComponent(
    `1:1 Session Request — ${payload.name.trim()} (${modeLabel})`,
  );
  const mailtoUrl = `mailto:${siteConfig.contact.email}?subject=${mailSubject}&body=${encodedText}`;

  return {
    whatsappUrl,
    mailtoUrl,
    formattedMessage,
  };
}
