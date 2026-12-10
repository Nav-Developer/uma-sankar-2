"use client";

import { FormEvent, useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import ArrowOutwardRoundedIcon from "@mui/icons-material/ArrowOutwardRounded";
import CheckCircleOutlineRoundedIcon from "@mui/icons-material/CheckCircleOutlineRounded";
import CallRoundedIcon from "@mui/icons-material/CallRounded";
import PlaceRoundedIcon from "@mui/icons-material/PlaceRounded";
import EmailRoundedIcon from "@mui/icons-material/EmailRounded";
import ContentCopyRoundedIcon from "@mui/icons-material/ContentCopyRounded";
import CheckRoundedIcon from "@mui/icons-material/CheckRounded";
import {
  SessionLanguage,
  SessionMode,
  SessionTopic,
  siteConfig,
  TimeSlot,
} from "@/data/site";
import {
  BookingSubmissionResult,
  prepareSessionBooking,
} from "@/lib/booking";
import FadeIn from "@/components/animations/FadeIn";
import SelectField from "@/components/ui/SelectField";

const serif = { fontFamily: "var(--font-bodoni), serif" };
const TEL_HREF = `tel:${siteConfig.contact.phoneDisplay.replace(/[^\d+]/g, "")}`;

interface BookingSectionProps {
  selectedMode: SessionMode;
  onModeChange: (mode: SessionMode) => void;
  selectedTopic: SessionTopic;
  onTopicChange: (topic: SessionTopic) => void;
  preselectedLocation?: string;
}

interface FormErrors {
  name?: string;
  address?: string;
  phone?: string;
}

export default function BookingSection({
  selectedMode,
  onModeChange,
  selectedTopic,
  onTopicChange,
  preselectedLocation,
}: BookingSectionProps) {
  const reduced = useReducedMotion();
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");
  const [language, setLanguage] = useState<SessionLanguage>("Tamil & English");
  const [timeSlot, setTimeSlot] = useState<TimeSlot>(
    siteConfig.booking.timeSlots[0],
  );
  const [notes, setNotes] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState<BookingSubmissionResult | null>(
    null,
  );
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!preselectedLocation) return;
    queueMicrotask(() => {
      setAddress(preselectedLocation);
      setErrors((prev) => ({ ...prev, address: undefined }));
    });
  }, [preselectedLocation]);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (name.trim().length < 2) {
      nextErrors.name = "Please enter your name.";
    }
    if (address.trim().length < 2) {
      nextErrors.address = "Please enter your city or town.";
    }
    const digitsOnly = phone.replace(/\D/g, "");
    if (digitsOnly.length < 10 || digitsOnly.length > 15) {
      nextErrors.phone =
        "Please enter a valid 10+ digit phone or WhatsApp number.";
    }
    return nextErrors;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    const result = prepareSessionBooking({
      name,
      address,
      phone,
      mode: selectedMode,
      topic: selectedTopic,
      language,
      timeSlot,
      notes,
    });

    setSubmitted(result);
    setCopied(false);
    window.open(result.whatsappUrl, "_blank", "noopener,noreferrer");
  };

  const handleCopyMessage = async () => {
    if (!submitted) return;
    try {
      await navigator.clipboard.writeText(submitted.formattedMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleReset = () => {
    setSubmitted(null);
    setName("");
    setAddress("");
    setPhone("");
    setNotes("");
    setErrors({});
    setCopied(false);
  };

  return (
    <section
      id="contact"
      className="navy-grid relative py-20 text-ink-a transition-colors duration-300 md:py-28"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-6 lg:grid-cols-12 lg:gap-12">
        {/* Left: Direct Details */}
        <div className="space-y-6 lg:col-span-5">
          <FadeIn>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-ink-a/60">
              {siteConfig.booking.eyebrow}
            </p>
            <h2
              className="mt-3 text-4xl leading-[1.04] tracking-[-0.02em] text-ink-a md:text-5xl"
              style={{ ...serif, fontWeight: 700 }}
            >
              {siteConfig.booking.headline}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-ink-a/75 sm:text-base">
              {siteConfig.booking.subtitle}
            </p>
          </FadeIn>

          <FadeIn delay={0.08}>
            <div className="rounded-[2rem] border border-ink-a/15 bg-ink-a/[0.05] p-7 backdrop-blur-xs sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-ink-a/60">
                Direct Contact
              </p>

              <ul className="mt-6 space-y-5 text-sm">
                <li className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-ink-a text-surface-a">
                    <CallRoundedIcon sx={{ fontSize: 18 }} />
                  </span>
                  <div>
                    <strong className="block text-xs uppercase tracking-[0.16em] text-ink-a/60">
                      Phone &amp; WhatsApp
                    </strong>
                    <a
                      href={TEL_HREF}
                      className="mt-0.5 block text-2xl text-ink-a transition-colors hover:opacity-75"
                      style={{ ...serif, fontWeight: 700 }}
                    >
                      {siteConfig.contact.phoneDisplay}
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-ink-a/12 text-ink-a">
                    <PlaceRoundedIcon sx={{ fontSize: 18 }} />
                  </span>
                  <div>
                    <strong className="block text-xs uppercase tracking-[0.16em] text-ink-a/60">
                      In-Person Meetings
                    </strong>
                    <span className="mt-0.5 block text-ink-a/85">
                      {siteConfig.brand.fullAddress}
                    </span>
                  </div>
                </li>

                <li className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-ink-a/12 text-ink-a">
                    <EmailRoundedIcon sx={{ fontSize: 18 }} />
                  </span>
                  <div>
                    <strong className="block text-xs uppercase tracking-[0.16em] text-ink-a/60">
                      Email
                    </strong>
                    <a
                      href={`mailto:${siteConfig.contact.email}`}
                      className="mt-0.5 block break-all text-ink-a/85 underline-offset-4 hover:text-ink-a hover:underline"
                    >
                      {siteConfig.contact.email}
                    </a>
                  </div>
                </li>
              </ul>

              <div className="mt-7 border-t border-ink-a/15 pt-5">
                <a
                  href={`https://wa.me/${siteConfig.contact.whatsappDigits}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-ink-a px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-surface-a transition hover:opacity-85"
                >
                  <span>Chat Directly on WhatsApp</span>
                  <ArrowOutwardRoundedIcon sx={{ fontSize: 16 }} />
                </a>
              </div>
            </div>
          </FadeIn>
        </div>

        {/* Right: Booking Card (Surface B) */}
        <div className="lg:col-span-7">
          <FadeIn delay={0.06}>
            <div className="rounded-[2rem] bg-surface-b p-7 text-ink-b ring-1 ring-ink-b/12 shadow-[0_24px_60px_rgba(0,0,0,0.35)] sm:p-10">
              {submitted ? (
                <motion.div
                  initial={reduced ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-6 py-2"
                >
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-ink-b text-surface-b">
                    <CheckCircleOutlineRoundedIcon />
                  </div>

                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-ink-b/60">
                      Ready to Send
                    </p>
                    <h3
                      className="mt-2 text-3xl text-ink-b"
                      style={{ ...serif, fontWeight: 700 }}
                    >
                      {siteConfig.booking.successTitle}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-ink-b/70">
                      {siteConfig.booking.successBody}
                    </p>
                  </div>

                  <pre className="whitespace-pre-wrap rounded-2xl bg-surface-b-muted p-4 font-sans text-xs leading-relaxed text-ink-b ring-1 ring-ink-b/12">
                    {submitted.formattedMessage}
                  </pre>

                  <div className="flex flex-wrap gap-3">
                    <a
                      href={submitted.whatsappUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-ink-b px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-surface-b transition hover:opacity-85"
                    >
                      <span>Open WhatsApp</span>
                      <ArrowOutwardRoundedIcon sx={{ fontSize: 16 }} />
                    </a>

                    <button
                      type="button"
                      onClick={handleCopyMessage}
                      className="inline-flex cursor-pointer items-center gap-2 rounded-full border-2 border-ink-b px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-ink-b transition hover:bg-ink-b hover:text-surface-b"
                    >
                      {copied ? (
                        <>
                          <CheckRoundedIcon sx={{ fontSize: 16 }} />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <ContentCopyRoundedIcon sx={{ fontSize: 16 }} />
                          <span>Copy Message</span>
                        </>
                      )}
                    </button>

                    <a
                      href={submitted.mailtoUrl}
                      className="inline-flex items-center gap-2 rounded-full bg-surface-b-muted px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-ink-b/80 transition hover:text-ink-b"
                    >
                      Email Instead
                    </a>
                  </div>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="cursor-pointer text-xs font-semibold uppercase tracking-[0.16em] text-ink-b/60 underline-offset-4 hover:text-ink-b hover:underline"
                  >
                    Edit or book another slot
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  {/* 1. Format */}
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="block text-xs font-semibold uppercase tracking-[0.18em] text-ink-b">
                        Session Format
                      </span>
                      {preselectedLocation && (
                        <span className="rounded-full bg-surface-b-muted px-3 py-1 text-[11px] font-semibold text-ink-b/80">
                          From Reach Map · {preselectedLocation}
                        </span>
                      )}
                    </div>

                    <div
                      role="radiogroup"
                      aria-label="Session Mode"
                      className="mt-2.5 grid grid-cols-1 gap-3 sm:grid-cols-2"
                    >
                      {siteConfig.sessions.tiers.map((tier) => {
                        const active = selectedMode === tier.id;
                        return (
                          <button
                            key={tier.id}
                            type="button"
                            role="radio"
                            aria-checked={active}
                            onClick={() => onModeChange(tier.id)}
                            className={`flex cursor-pointer items-center justify-between gap-3 rounded-2xl border-2 px-4 py-3.5 text-left transition-all ${
                              active
                                ? "border-ink-b bg-ink-b text-surface-b shadow-sm"
                                : "border-ink-b/16 bg-surface-b text-ink-b/75 hover:border-ink-b/45 hover:text-ink-b"
                            }`}
                          >
                            <span className="flex items-center gap-3">
                              <span
                                aria-hidden="true"
                                className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border ${
                                  active
                                    ? "border-surface-b bg-surface-b"
                                    : "border-ink-b/35"
                                }`}
                              >
                                {active && (
                                  <span className="h-1.5 w-1.5 rounded-full bg-ink-b" />
                                )}
                              </span>
                              <span>
                                <span
                                  className={`block text-sm font-bold ${
                                    active ? "text-surface-b" : "text-ink-b"
                                  }`}
                                >
                                  {tier.title}
                                </span>
                                <span
                                  className={`block text-xs ${
                                    active
                                      ? "text-surface-b/75"
                                      : "text-ink-b/60"
                                  }`}
                                >
                                  {tier.badge}
                                </span>
                              </span>
                            </span>
                            <span
                              className={`shrink-0 text-2xl ${
                                active ? "text-surface-b" : "text-ink-b"
                              }`}
                              style={{ ...serif, fontWeight: 700 }}
                            >
                              {tier.price}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* 2. Topic & Language (Custom Dropdowns) */}
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <SelectField
                      id="booking-topic"
                      label="Topic to Discuss"
                      value={selectedTopic}
                      options={siteConfig.booking.topics}
                      onChange={onTopicChange}
                    />

                    <SelectField
                      id="booking-language"
                      label="Preferred Language"
                      value={language}
                      options={siteConfig.booking.languages}
                      onChange={setLanguage}
                    />
                  </div>

                  {/* 3. Name & Preferred Time */}
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="booking-name"
                        className="block text-xs font-semibold uppercase tracking-[0.16em] text-ink-b/70"
                      >
                        Your Name
                      </label>
                      <input
                        id="booking-name"
                        name="name"
                        type="text"
                        required
                        autoComplete="name"
                        placeholder="e.g., Karthik Raja"
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          if (errors.name)
                            setErrors({ ...errors, name: undefined });
                        }}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? "error-name" : undefined}
                        className="light-field mt-2"
                      />
                      {errors.name && (
                        <p
                          id="error-name"
                          className="mt-1.5 text-xs font-semibold text-ink-b"
                        >
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <SelectField
                      id="booking-timeslot"
                      label="Preferred Time"
                      value={timeSlot}
                      options={siteConfig.booking.timeSlots}
                      onChange={setTimeSlot}
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="booking-address"
                        className="block text-xs font-semibold uppercase tracking-[0.16em] text-ink-b/70"
                      >
                        City / Town
                      </label>
                      <input
                        id="booking-address"
                        name="address"
                        type="text"
                        required
                        autoComplete="street-address"
                        placeholder="e.g., Madurai, TN"
                        value={address}
                        onChange={(e) => {
                          setAddress(e.target.value);
                          if (errors.address)
                            setErrors({ ...errors, address: undefined });
                        }}
                        aria-invalid={Boolean(errors.address)}
                        aria-describedby={
                          errors.address ? "error-address" : undefined
                        }
                        className="light-field mt-2"
                      />
                      {errors.address && (
                        <p
                          id="error-address"
                          className="mt-1.5 text-xs font-semibold text-ink-b"
                        >
                          {errors.address}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="booking-phone"
                        className="block text-xs font-semibold uppercase tracking-[0.16em] text-ink-b/70"
                      >
                        Phone / WhatsApp Number
                      </label>
                      <input
                        id="booking-phone"
                        name="phone"
                        type="tel"
                        required
                        autoComplete="tel"
                        placeholder="+91 98765 43210"
                        value={phone}
                        onChange={(e) => {
                          setPhone(e.target.value);
                          if (errors.phone)
                            setErrors({ ...errors, phone: undefined });
                        }}
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={
                          errors.phone ? "error-phone" : undefined
                        }
                        className="light-field mt-2"
                      />
                      {errors.phone && (
                        <p
                          id="error-phone"
                          className="mt-1.5 text-xs font-semibold text-ink-b"
                        >
                          {errors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="booking-notes"
                      className="block text-xs font-semibold uppercase tracking-[0.16em] text-ink-b/70"
                    >
                      Any Specific Question? (Optional)
                    </label>
                    <textarea
                      id="booking-notes"
                      rows={2}
                      placeholder="e.g., First-time learner, want to understand Bitcoin and Beldex safely..."
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      className="light-field mt-2 resize-none"
                    />
                  </div>

                  <div className="flex flex-col items-start justify-between gap-4 pt-2 sm:flex-row sm:items-center">
                    <button
                      type="submit"
                      className="inline-flex w-full shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full bg-ink-b px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-surface-b transition hover:-translate-y-0.5 hover:opacity-85 sm:w-auto sm:text-sm"
                    >
                      <span>Continue to WhatsApp</span>
                      <ArrowOutwardRoundedIcon sx={{ fontSize: 16 }} />
                    </button>
                    <span className="text-xs text-ink-b/60">
                      Educational guidance only · Never financial advice
                    </span>
                  </div>
                </form>
              )}
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
