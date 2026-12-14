import type { Metadata } from "next";
import Link from "next/link";
import ArrowBackRoundedIcon from "@mui/icons-material/ArrowBackRounded";
import QuickAssistBar from "@/components/layout/QuickAssistBar";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Umasankar S collects, stores, protects, and deletes booking form data and payment receipts.",
  alternates: {
    canonical: "/privacy",
  },
};

const serif = { fontFamily: "var(--font-bodoni), serif" };

const COLLECTED_ITEMS = [
  {
    label: "Identity & Contact",
    detail: "Your full name, email address, and city or town.",
  },
  {
    label: "Session Details",
    detail:
      "Chosen session format (Online 1:1 or Offline 1:1), discussion topic, preferred language, and preferred time slot.",
  },
  {
    label: "Payment Receipt",
    detail:
      "The payment screenshot or PDF receipt attached to confirm your booking.",
  },
  {
    label: "Optional Question",
    detail:
      "Any specific question or note you choose to include in the form.",
  },
];

export default function PrivacyPage() {
  return (
    <>
      <section className="relative bg-surface-b pb-24 pt-32 text-ink-b transition-colors duration-300 md:pb-32 md:pt-36">
        <div className="mx-auto max-w-4xl px-6">
          <div className="mb-8">
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-full border border-ink-b/20 bg-surface-b-muted px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-ink-b transition hover:bg-ink-b hover:text-surface-b"
            >
              <ArrowBackRoundedIcon sx={{ fontSize: 15 }} />
              <span>Back to Home</span>
            </Link>
          </div>

          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-ink-b/55">
            Privacy Policy
          </p>
          <h1
            className="mt-3 text-4xl leading-[1.04] tracking-[-0.02em] text-ink-b md:text-6xl"
            style={{ ...serif, fontWeight: 700 }}
          >
            Your information stays private and purposeful.
          </h1>
          <p className="mt-4 text-xs font-semibold uppercase tracking-[0.16em] text-ink-b/55">
            Last updated: December 14, 2026
          </p>

          <div className="mt-12 space-y-6">
            <article className="rounded-[2rem] bg-surface-b-muted p-7 ring-1 ring-ink-b/12 sm:p-8">
              <h2
                className="text-2xl text-ink-b sm:text-3xl"
                style={{ ...serif, fontWeight: 700 }}
              >
                1. Data Collected by the Booking Form
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-b/75 sm:text-base">
                When you submit the 1:1 session booking form on this website, we
                collect only the details required to arrange your session:
              </p>
              <ul className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {COLLECTED_ITEMS.map((item) => (
                  <li
                    key={item.label}
                    className="rounded-2xl bg-surface-b p-4 ring-1 ring-ink-b/10"
                  >
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ink-b">
                      {item.label}
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-ink-b/70">
                      {item.detail}
                    </p>
                  </li>
                ))}
              </ul>
            </article>

            <article className="rounded-[2rem] bg-surface-b-muted p-7 ring-1 ring-ink-b/12 sm:p-8">
              <h2
                className="text-2xl text-ink-b sm:text-3xl"
                style={{ ...serif, fontWeight: 700 }}
              >
                2. How Your Data Is Used
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-b/75 sm:text-base">
                Your details and payment receipt are used strictly to verify
                your payment, schedule your requested 1:1 session, and send you
                booking confirmations or session updates. We do not use your
                information for marketing lists, automated profiling, or
                unrelated outreach.
              </p>
            </article>

            <article className="rounded-[2rem] bg-surface-b-muted p-7 ring-1 ring-ink-b/12 sm:p-8">
              <h2
                className="text-2xl text-ink-b sm:text-3xl"
                style={{ ...serif, fontWeight: 700 }}
              >
                3. Storage &amp; Third-Party Sharing
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-b/75 sm:text-base">
                Booking details are securely stored in our private Google Sheets
                schedule log, and uploaded payment receipts are stored in our
                private Google Drive folder (with confirmation emails sent via
                Gmail). Your data is never sold, rented, or shared with third
                parties.
              </p>
            </article>

            <article className="rounded-[2rem] bg-surface-a p-7 text-ink-a ring-1 ring-ink-a/12 sm:p-8">
              <h2
                className="text-2xl text-ink-a sm:text-3xl"
                style={{ ...serif, fontWeight: 700 }}
              >
                4. Requesting Data Deletion
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-a/80 sm:text-base">
                You can request access to, correction of, or permanent deletion
                of your booking record and payment receipt at any time by
                emailing{" "}
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="font-semibold text-ink-a underline decoration-ink-a/40 underline-offset-4 hover:opacity-80"
                >
                  {siteConfig.contact.email}
                </a>{" "}
                from the email address used for your booking.
              </p>
            </article>
          </div>
        </div>
      </section>
      <QuickAssistBar />
    </>
  );
}
