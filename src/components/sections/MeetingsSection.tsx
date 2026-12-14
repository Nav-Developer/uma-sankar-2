"use client";

import { useState } from "react";
import Link from "next/link";
import ArrowBackRoundedIcon from "@mui/icons-material/ArrowBackRounded";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import { MeetingCategory, siteConfig } from "@/data/site";
import FadeIn from "@/components/animations/FadeIn";
import PhotoGalleryGrid from "@/components/ui/PhotoGalleryGrid";

const serif = { fontFamily: "var(--font-bodoni), serif" };

const FILTERS: { id: MeetingCategory; label: string }[] = [
  { id: "all", label: "All Sessions" },
  { id: "beldex", label: "BELDEX Briefings" },
  { id: "bitcoin", label: "Bitcoin Seminars" },
  { id: "community", label: "Community Meets" },
];

interface MeetingsSectionProps {
  mode?: "preview" | "full";
}

export default function MeetingsSection({
  mode = "preview",
}: MeetingsSectionProps) {
  const [filter, setFilter] = useState<MeetingCategory>("all");

  const filteredItems =
    filter === "all"
      ? siteConfig.meetings.items
      : siteConfig.meetings.items.filter((m) => m.category === filter);

  // Preview shows 5 photo cards + 1 Invite card = 6 cards total; full page shows all photos.
  const items = mode === "preview" ? filteredItems.slice(0, 5) : filteredItems;

  return (
    <section
      id="meetings"
      className={`relative bg-surface-b text-ink-b transition-colors duration-300 ${
        mode === "full" ? "pb-24 pt-32 md:pb-32 md:pt-36" : "py-20 md:py-28"
      }`}
    >
      <div className="mx-auto max-w-7xl px-6">
        {mode === "full" && (
          <div className="mb-8">
            <Link
              href="/#meetings"
              className="inline-flex items-center gap-2 rounded-full border border-ink-b/20 bg-surface-b-muted px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-ink-b transition hover:bg-ink-b hover:text-surface-b"
            >
              <ArrowBackRoundedIcon sx={{ fontSize: 15 }} />
              <span>Back to Home</span>
            </Link>
          </div>
        )}

        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <FadeIn>
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-ink-b/55">
                {mode === "full"
                  ? "Full Gallery · Seminars & Field Sessions"
                  : siteConfig.meetings.eyebrow}
              </p>
              <h2
                className="mt-3 text-4xl leading-[1.04] tracking-[-0.02em] text-ink-b md:text-6xl"
                style={{ ...serif, fontWeight: 700 }}
              >
                {siteConfig.meetings.headline}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-ink-b/70 sm:text-base">
                {siteConfig.meetings.subtitle}
              </p>
            </div>
          </FadeIn>

          <FadeIn delay={0.08}>
            <div
              role="tablist"
              aria-label="Filter meeting categories"
              className="flex flex-wrap gap-2"
            >
              {FILTERS.map((f) => {
                const active = filter === f.id;
                return (
                  <button
                    key={f.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setFilter(f.id)}
                    className={`cursor-pointer rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                      active
                        ? "bg-ink-b text-surface-b shadow-sm"
                        : "bg-surface-b-muted text-ink-b/70 hover:text-ink-b"
                    }`}
                  >
                    {f.label}
                  </button>
                );
              })}
            </div>
          </FadeIn>
        </div>

        <PhotoGalleryGrid
          key={`${mode}-${filter}`}
          items={items}
          cardSurfaceClass="bg-surface-b-muted"
          trailingCard={
            <FadeIn delay={0.12}>
              <div className="flex h-full flex-col justify-between rounded-[2rem] bg-surface-a p-7 text-ink-a ring-1 ring-ink-a/12 shadow-[0_24px_60px_-20px_rgba(5,11,30,0.35)] sm:p-8">
                <div>
                  <span className="inline-block rounded-full bg-ink-a/12 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-ink-a">
                    Invite to Speak
                  </span>
                  <h3
                    className="mt-5 text-3xl leading-tight text-ink-a"
                    style={{ ...serif, fontWeight: 700 }}
                  >
                    Host a BELDEX &amp; Bitcoin Awareness Talk
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-a/75">
                    Want Umasankar S to speak to your business group, trade
                    circle, or community organization in Tamil Nadu or abroad?
                    Send a quick email to {siteConfig.contact.email}.
                  </p>
                </div>

                <div className="mt-7 space-y-3 border-t border-ink-a/15 pt-5">
                  <p className="text-xs font-medium uppercase tracking-[0.14em] text-ink-a/60">
                    Madurai · 11 TN Districts · UAE · Sri Lanka · Malaysia
                  </p>
                  <Link
                    href="/#contact"
                    className="inline-flex w-full items-center justify-center rounded-full bg-ink-a px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-surface-a transition hover:opacity-85"
                  >
                    Request a Group Session
                  </Link>
                </div>
              </div>
            </FadeIn>
          }
        />

        {mode === "preview" && (
          <FadeIn delay={0.1}>
            <div className="mt-12 flex flex-col items-center justify-center gap-3 text-center">
              <Link
                href="/gallery"
                className="inline-flex items-center gap-2.5 rounded-full bg-ink-b px-8 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-surface-b shadow-[0_14px_34px_-14px_rgba(5,11,30,0.45)] transition hover:-translate-y-0.5 hover:opacity-90 sm:text-sm"
              >
                <span>Show More</span>
                <ArrowForwardRoundedIcon sx={{ fontSize: 17 }} />
              </Link>
              <p className="text-xs text-ink-b/55">
                View all {siteConfig.meetings.items.length} seminar &amp;
                community photos on the gallery page
              </p>
            </div>
          </FadeIn>
        )}
      </div>
    </section>
  );
}
