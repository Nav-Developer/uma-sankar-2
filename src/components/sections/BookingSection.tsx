"use client";

import { ChangeEvent, FormEvent, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import ArrowOutwardRoundedIcon from "@mui/icons-material/ArrowOutwardRounded";
import CheckCircleOutlineRoundedIcon from "@mui/icons-material/CheckCircleOutlineRounded";
import PlaceRoundedIcon from "@mui/icons-material/PlaceRounded";
import EmailRoundedIcon from "@mui/icons-material/EmailRounded";
import ContentCopyRoundedIcon from "@mui/icons-material/ContentCopyRounded";
import CheckRoundedIcon from "@mui/icons-material/CheckRounded";
import AttachFileRoundedIcon from "@mui/icons-material/AttachFileRounded";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import ExpandMoreRoundedIcon from "@mui/icons-material/ExpandMoreRounded";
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
const MAX_ATTACHMENT_BYTES = 10 * 1024 * 1024;
const ALLOWED_EXTENSIONS = [".jpg", ".jpeg", ".png", ".webp", ".pdf"];
const ALLOWED_MIME_TYPES = new Set([
  "image/jpeg",
  "image/jpg",
  "image/png",
  "image/webp",
  "application/pdf",
]);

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
  email?: string;
  attachment?: string;
  submit?: string;
}

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export default function BookingSection({
  selectedMode,
  onModeChange,
  selectedTopic,
  onTopicChange,
  preselectedLocation,
}: BookingSectionProps) {
  const reduced = useReducedMotion();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [email, setEmail] = useState("");
  const [language, setLanguage] = useState<SessionLanguage>("Tamil & English");
  const [timeSlot, setTimeSlot] = useState<TimeSlot>(
    siteConfig.booking.timeSlots[0],
  );
  const [notes, setNotes] = useState("");
  const [honeypotValue, setHoneypotValue] = useState("");
  const [bankDetailsOpen, setBankDetailsOpen] = useState(false);
  const [paymentFile, setPaymentFile] = useState<File | null>(null);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState<BookingSubmissionResult | null>(
    null,
  );
  const [copied, setCopied] = useState(false);
  const [copiedBankField, setCopiedBankField] = useState<
    "account" | "ifsc" | null
  >(null);

  const activeTier =
    siteConfig.sessions.tiers.find((t) => t.id === selectedMode) ??
    siteConfig.sessions.tiers[0];
  const { bankDetails } = siteConfig.booking;

  const handleCopyBankField = async (
    field: "account" | "ifsc",
    value: string,
  ) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedBankField(field);
      setTimeout(() => setCopiedBankField(null), 1800);
    } catch {
      setCopiedBankField(null);
    }
  };

  useEffect(() => {
    if (!preselectedLocation) return;
    queueMicrotask(() => {
      setAddress(preselectedLocation);
      setErrors((prev) => ({ ...prev, address: undefined }));
    });
  }, [preselectedLocation]);

  const validateAttachment = (file: File | null): string | undefined => {
    if (!file) {
      return "Please attach your payment screenshot or receipt (mandatory).";
    }
    if (file.size > MAX_ATTACHMENT_BYTES) {
      return "Attachment must be 10 MB or smaller.";
    }
    const lowerName = file.name.toLowerCase();
    const hasAllowedExt = ALLOWED_EXTENSIONS.some((ext) =>
      lowerName.endsWith(ext),
    );
    const isAllowedMime =
      file.type === "" || ALLOWED_MIME_TYPES.has(file.type);
    if (!hasAllowedExt || !isAllowedMime) {
      return "Please upload a JPG, PNG, WEBP image or PDF receipt.";
    }
    return undefined;
  };

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (name.trim().length < 2) {
      nextErrors.name = "Please enter your name.";
    }
    if (address.trim().length < 2) {
      nextErrors.address = "Please enter your city or town.";
    }
    const trimmedEmail = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      nextErrors.email = "Please enter a valid email address.";
    }
    const attachmentError = validateAttachment(paymentFile);
    if (attachmentError) {
      nextErrors.attachment = attachmentError;
    }
    return nextErrors;
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] ?? null;
    setPaymentFile(file);
    const attachmentError = file ? validateAttachment(file) : undefined;
    setErrors((prev) => ({ ...prev, attachment: attachmentError, submit: undefined }));
  };

  const handleClearFile = () => {
    setPaymentFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
    setErrors((prev) => ({ ...prev, attachment: undefined }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0 || !paymentFile) {
      requestAnimationFrame(() => {
        const firstInvalid = document.querySelector<HTMLElement>(
          "#contact [aria-invalid='true'], #error-attachment",
        );
        firstInvalid?.scrollIntoView({ behavior: "smooth", block: "center" });
      });
      return;
    }

    setSubmitting(true);
    try {
      const formData = new FormData();
      formData.append("name", name.trim());
      formData.append("address", address.trim());
      formData.append("email", email.trim());
      formData.append("mode", selectedMode);
      formData.append("topic", selectedTopic);
      formData.append("language", language);
      formData.append("timeSlot", timeSlot);
      formData.append("notes", notes.trim());
      formData.append("hp_confirm", honeypotValue);
      formData.append("paymentProof", paymentFile);

      const res = await fetch("/api/booking", {
        method: "POST",
        body: formData,
      });

      const data = (await res.json()) as {
        ok?: boolean;
        error?: string;
        bookingId?: string;
        attachmentName?: string;
      };

      if (!res.ok || !data.ok) {
        setErrors((prev) => ({
          ...prev,
          submit:
            data.error ||
            "Could not submit your booking. Please verify your attachment and try again.",
        }));
        return;
      }

      const result = prepareSessionBooking({
        name,
        address,
        email,
        mode: selectedMode,
        topic: selectedTopic,
        language,
        timeSlot,
        notes,
        bookingId: data.bookingId,
        attachmentName: data.attachmentName ?? paymentFile.name,
      });

      setSubmitted(result);
      setCopied(false);
    } catch {
      setErrors((prev) => ({
        ...prev,
        submit: "Network error while uploading your payment attachment. Please try again.",
      }));
    } finally {
      setSubmitting(false);
    }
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
    setEmail("");
    setNotes("");
    setHoneypotValue("");
    setPaymentFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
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
                    <EmailRoundedIcon sx={{ fontSize: 18 }} />
                  </span>
                  <div>
                    <strong className="block text-xs uppercase tracking-[0.16em] text-ink-a/60">
                      Official Email
                    </strong>
                    <a
                      href={`mailto:${siteConfig.contact.email}`}
                      className="mt-0.5 block break-all text-lg text-ink-a underline-offset-4 transition-colors hover:underline sm:text-xl"
                      style={{ ...serif, fontWeight: 700 }}
                    >
                      {siteConfig.contact.email}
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
              </ul>

              <div className="mt-7 border-t border-ink-a/15 pt-5">
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-ink-a px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-surface-a transition hover:opacity-85"
                >
                  <span>Email {siteConfig.brand.wordmark}</span>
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
                      {submitted.bookingId
                        ? `Reference · ${submitted.bookingId}`
                        : "Saved & Ready"}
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
                      href={submitted.mailtoUrl}
                      className="inline-flex items-center gap-2 rounded-full bg-ink-b px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-surface-b transition hover:opacity-85"
                    >
                      <span>Open Email App</span>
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
                          <span>Copy Details</span>
                        </>
                      )}
                    </button>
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
                  {/* Honeypot field hidden from users and browser autofill */}
                  <div aria-hidden="true" style={{ display: "none" }}>
                    <label htmlFor="booking-hp-confirm">Leave blank</label>
                    <input
                      id="booking-hp-confirm"
                      name="hp_confirm"
                      type="text"
                      tabIndex={-1}
                      autoComplete="new-password"
                      value={honeypotValue}
                      onChange={(e) => setHoneypotValue(e.target.value)}
                    />
                  </div>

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
                              className={`shrink-0 text-xs font-semibold uppercase tracking-[0.12em] ${
                                active ? "text-surface-b/85" : "text-ink-b/65"
                              }`}
                            >
                              {tier.id === "online" ? "45 min" : "60 min"}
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
                        className={`block text-xs font-semibold uppercase tracking-[0.16em] ${
                          errors.name ? "text-red-500" : "text-ink-b/70"
                        }`}
                      >
                        Your Name <span className="text-red-500">*</span>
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
                          className="mt-1.5 text-xs font-semibold text-red-500"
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
                        className={`block text-xs font-semibold uppercase tracking-[0.16em] ${
                          errors.address ? "text-red-500" : "text-ink-b/70"
                        }`}
                      >
                        City / Town <span className="text-red-500">*</span>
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
                          className="mt-1.5 text-xs font-semibold text-red-500"
                        >
                          {errors.address}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="booking-email"
                        className={`block text-xs font-semibold uppercase tracking-[0.16em] ${
                          errors.email ? "text-red-500" : "text-ink-b/70"
                        }`}
                      >
                        Your Email Address{" "}
                        <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="booking-email"
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        placeholder="you@example.com"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (errors.email)
                            setErrors({ ...errors, email: undefined });
                        }}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={
                          errors.email ? "error-email" : undefined
                        }
                        className="light-field mt-2"
                      />
                      {errors.email && (
                        <p
                          id="error-email"
                          className="mt-1.5 text-xs font-semibold text-red-500"
                        >
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* 4. Selected Session Fee + Bank Details Accordion + Mandatory Payment Attachment */}
                  <div className="space-y-3.5">
                    <div className="overflow-hidden rounded-2xl border border-ink-b/18 bg-surface-b-muted">
                      <div className="flex flex-wrap items-center justify-between gap-3 p-4 sm:px-5">
                        <div>
                          <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-ink-b/60">
                            Session Fee · {activeTier.title}
                          </p>
                          <p className="mt-0.5 text-xs text-ink-b/70">
                            {activeTier.duration} · Transfer &amp; attach receipt
                            below
                          </p>
                        </div>
                        <span
                          className="text-3xl leading-none text-ink-b"
                          style={{ ...serif, fontWeight: 700 }}
                        >
                          {activeTier.price}
                        </span>
                      </div>

                      <div className="border-t border-ink-b/12">
                        <button
                          type="button"
                          onClick={() => setBankDetailsOpen((prev) => !prev)}
                          aria-expanded={bankDetailsOpen}
                          aria-controls="bank-details-panel"
                          className="flex w-full cursor-pointer items-center justify-between gap-3 px-4 py-3 text-left transition-colors hover:bg-surface-b/50 sm:px-5"
                        >
                          <span className="flex items-center gap-2.5">
                            <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-ink-b">
                              Bank Account Details
                            </span>
                            <span className="rounded-full bg-surface-b px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-ink-b/70 ring-1 ring-ink-b/12">
                              Bank Transfer
                            </span>
                          </span>
                          <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-ink-b/75">
                            <span>{bankDetailsOpen ? "Hide" : "View"}</span>
                            <ExpandMoreRoundedIcon
                              sx={{ fontSize: 18 }}
                              className={`transition-transform duration-200 ${
                                bankDetailsOpen ? "rotate-180" : ""
                              }`}
                            />
                          </span>
                        </button>

                        <AnimatePresence initial={false}>
                          {bankDetailsOpen && (
                            <motion.div
                              id="bank-details-panel"
                              initial={
                                reduced ? false : { height: 0, opacity: 0 }
                              }
                              animate={{ height: "auto", opacity: 1 }}
                              exit={
                                reduced
                                  ? undefined
                                  : { height: 0, opacity: 0 }
                              }
                              transition={{ duration: 0.22 }}
                              className="overflow-hidden"
                            >
                              <dl className="grid grid-cols-1 gap-2.5 border-t border-ink-b/12 p-4 text-xs sm:grid-cols-2 sm:p-5">
                                <div className="rounded-xl bg-surface-b px-3 py-2 ring-1 ring-ink-b/10">
                                  <dt className="text-[10px] font-semibold uppercase tracking-[0.14em] text-ink-b/55">
                                    Account Holder Name
                                  </dt>
                                  <dd className="mt-0.5 font-semibold text-ink-b">
                                    {bankDetails.accountHolderName}
                                  </dd>
                                </div>

                                <div className="rounded-xl bg-surface-b px-3 py-2 ring-1 ring-ink-b/10">
                                  <dt className="text-[10px] font-semibold uppercase tracking-[0.14em] text-ink-b/55">
                                    Bank Name
                                  </dt>
                                  <dd className="mt-0.5 font-semibold text-ink-b">
                                    {bankDetails.bankName}
                                  </dd>
                                </div>

                                <div className="flex items-center justify-between gap-2 rounded-xl bg-surface-b px-3 py-2 ring-1 ring-ink-b/10">
                                  <div className="min-w-0">
                                    <dt className="text-[10px] font-semibold uppercase tracking-[0.14em] text-ink-b/55">
                                      Account Number
                                    </dt>
                                    <dd className="mt-0.5 font-mono text-xs font-semibold tracking-wide text-ink-b">
                                      {bankDetails.accountNumber}
                                    </dd>
                                  </div>
                                  <button
                                    type="button"
                                    onClick={() =>
                                      handleCopyBankField(
                                        "account",
                                        bankDetails.accountNumber,
                                      )
                                    }
                                    className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-full bg-surface-b-muted px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.1em] text-ink-b transition hover:bg-ink-b hover:text-surface-b"
                                  >
                                    {copiedBankField === "account" ? (
                                      <>
                                        <CheckRoundedIcon
                                          sx={{ fontSize: 12 }}
                                        />
                                        <span>Copied</span>
                                      </>
                                    ) : (
                                      <>
                                        <ContentCopyRoundedIcon
                                          sx={{ fontSize: 12 }}
                                        />
                                        <span>Copy</span>
                                      </>
                                    )}
                                  </button>
                                </div>

                                <div className="flex items-center justify-between gap-2 rounded-xl bg-surface-b px-3 py-2 ring-1 ring-ink-b/10">
                                  <div className="min-w-0">
                                    <dt className="text-[10px] font-semibold uppercase tracking-[0.14em] text-ink-b/55">
                                      IFSC Code
                                    </dt>
                                    <dd className="mt-0.5 font-mono text-xs font-semibold tracking-wide text-ink-b">
                                      {bankDetails.ifscCode}
                                    </dd>
                                  </div>
                                  <button
                                    type="button"
                                    onClick={() =>
                                      handleCopyBankField(
                                        "ifsc",
                                        bankDetails.ifscCode,
                                      )
                                    }
                                    className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-full bg-surface-b-muted px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.1em] text-ink-b transition hover:bg-ink-b hover:text-surface-b"
                                  >
                                    {copiedBankField === "ifsc" ? (
                                      <>
                                        <CheckRoundedIcon
                                          sx={{ fontSize: 12 }}
                                        />
                                        <span>Copied</span>
                                      </>
                                    ) : (
                                      <>
                                        <ContentCopyRoundedIcon
                                          sx={{ fontSize: 12 }}
                                        />
                                        <span>Copy</span>
                                      </>
                                    )}
                                  </button>
                                </div>

                                <div className="rounded-xl bg-surface-b px-3 py-2 ring-1 ring-ink-b/10 sm:col-span-2">
                                  <dt className="text-[10px] font-semibold uppercase tracking-[0.14em] text-ink-b/55">
                                    Branch
                                  </dt>
                                  <dd className="mt-0.5 font-semibold text-ink-b">
                                    {bankDetails.branch}
                                  </dd>
                                </div>
                              </dl>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <label
                        htmlFor="booking-attachment"
                        className={`block text-xs font-semibold uppercase tracking-[0.16em] ${
                          errors.attachment ? "text-red-500" : "text-ink-b/70"
                        }`}
                      >
                        Payment Receipt <span className="text-red-500">*</span>
                      </label>
                      <span className="text-[11px] font-medium text-ink-b/55">
                        JPG, PNG, WEBP or PDF · Max 10 MB
                      </span>
                    </div>

                    <div>
                      <input
                        ref={fileInputRef}
                        id="booking-attachment"
                        name="paymentProof"
                        type="file"
                        required
                        accept=".jpg,.jpeg,.png,.webp,.pdf,image/jpeg,image/png,image/webp,application/pdf"
                        onChange={handleFileChange}
                        aria-invalid={Boolean(errors.attachment)}
                        aria-describedby={
                          errors.attachment ? "error-attachment" : undefined
                        }
                        className="sr-only"
                      />

                      {paymentFile ? (
                        <div
                          className={`flex items-center justify-between gap-3 rounded-2xl border px-4 py-3 ${
                            errors.attachment
                              ? "border-red-500 bg-red-500/10 ring-2 ring-red-500/20"
                              : "border-ink-b/25 bg-surface-b-muted"
                          }`}
                        >
                          <div className="flex min-w-0 items-center gap-3">
                            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-ink-b text-surface-b">
                              <AttachFileRoundedIcon sx={{ fontSize: 18 }} />
                            </span>
                            <div className="min-w-0">
                              <p className="truncate text-sm font-semibold text-ink-b">
                                {paymentFile.name}
                              </p>
                              <p className="text-xs text-ink-b/60">
                                {formatBytes(paymentFile.size)} · Attached
                              </p>
                            </div>
                          </div>

                          <div className="flex shrink-0 items-center gap-2">
                            <label
                              htmlFor="booking-attachment"
                              className="cursor-pointer rounded-full border border-ink-b/25 px-3 py-1 text-xs font-semibold text-ink-b transition hover:bg-ink-b hover:text-surface-b"
                            >
                              Replace
                            </label>
                            <button
                              type="button"
                              onClick={handleClearFile}
                              aria-label="Remove attachment"
                              className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-full bg-ink-b/10 text-ink-b transition hover:bg-ink-b hover:text-surface-b"
                            >
                              <CloseRoundedIcon sx={{ fontSize: 15 }} />
                            </button>
                          </div>
                        </div>
                      ) : (
                        <label
                          htmlFor="booking-attachment"
                          className={`flex cursor-pointer items-center justify-between gap-3 rounded-2xl border border-dashed px-4 py-3 text-sm transition ${
                            errors.attachment
                              ? "border-red-500 bg-red-500/10 text-red-500 ring-2 ring-red-500/20"
                              : "border-ink-b/35 bg-surface-b-muted/55 text-ink-b/75 hover:border-ink-b hover:bg-surface-b-muted hover:text-ink-b"
                          }`}
                        >
                          <span className="flex items-center gap-3">
                            <span
                              className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                                errors.attachment
                                  ? "bg-red-500/15 text-red-500"
                                  : "bg-ink-b/10 text-ink-b"
                              }`}
                            >
                              <AttachFileRoundedIcon sx={{ fontSize: 18 }} />
                            </span>
                            <span>
                              <strong
                                className={`block text-xs font-semibold uppercase tracking-[0.12em] ${
                                  errors.attachment
                                    ? "text-red-500"
                                    : "text-ink-b"
                                }`}
                              >
                                Attach Payment Receipt
                              </strong>
                              <span
                                className={`text-xs ${
                                  errors.attachment
                                    ? "text-red-400"
                                    : "text-ink-b/60"
                                }`}
                              >
                                Upload screenshot or PDF
                              </span>
                            </span>
                          </span>
                          <span className="shrink-0 rounded-full bg-ink-b px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-surface-b">
                            Choose File
                          </span>
                        </label>
                      )}
                    </div>

                    {errors.attachment && (
                      <p
                        id="error-attachment"
                        className="text-xs font-semibold text-red-500"
                      >
                        {errors.attachment}
                      </p>
                    )}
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

                  {errors.submit && (
                    <p
                      role="alert"
                      className="rounded-xl border border-red-500/60 bg-red-500/10 px-4 py-3 text-xs font-semibold text-red-500"
                    >
                      {errors.submit}
                    </p>
                  )}

                  <div className="flex flex-col items-start justify-between gap-4 pt-2 sm:flex-row sm:items-center">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex w-full shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full bg-ink-b px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-surface-b transition hover:-translate-y-0.5 hover:opacity-85 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto sm:text-sm"
                    >
                      <span>
                        {submitting ? "Submitting Booking..." : "Submit Booking"}
                      </span>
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
