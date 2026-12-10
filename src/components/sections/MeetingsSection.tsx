"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import ZoomInRoundedIcon from "@mui/icons-material/ZoomInRounded";
import PlaceRoundedIcon from "@mui/icons-material/PlaceRounded";
import ArrowBackRoundedIcon from "@mui/icons-material/ArrowBackRounded";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import { MeetingCategory, siteConfig } from "@/data/site";
import FadeIn from "@/components/animations/FadeIn";

const serif = { fontFamily: "var(--font-bodoni), serif" };

const FILTERS: { id: MeetingCategory; label: string }[] = [
  { id: "all", label: "All Sessions" },
  { id: "beldex", label: "BELDEX Briefings" },
  { id: "bitcoin", label: "Bitcoin Seminars" },
  { id: "community", label: "Community Meets" },
];

export default function MeetingsSection() {
  const reduced = useReducedMotion();
  const [filter, setFilter] = useState<MeetingCategory>("all");
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const items =
    filter === "all"
      ? siteConfig.meetings.items
      : siteConfig.meetings.items.filter((m) => m.category === filter);

  const lightboxItem =
    lightboxIdx !== null ? (items[lightboxIdx] ?? null) : null;

  const showPrev = useCallback(() => {
    setLightboxIdx((prev) =>
      prev === null ? null : (prev - 1 + items.length) % items.length,
    );
  }, [items.length]);

  const showNext = useCallback(() => {
    setLightboxIdx((prev) =>
      prev === null ? null : (prev + 1) % items.length,
    );
  }, [items.length]);

  useEffect(() => {
    if (lightboxIdx === null) return;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIdx(null);
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [lightboxIdx, showPrev, showNext]);

  return (
    <section
      id="meetings"
      className="relative bg-surface-b py-20 text-ink-b transition-colors duration-300 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <FadeIn>
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-ink-b/55">
                {siteConfig.meetings.eyebrow}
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
                    onClick={() => {
                      setFilter(f.id);
                      setLightboxIdx(null);
                    }}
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

        {/* Gallery Grid */}
        <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {items.map((item, idx) => (
            <FadeIn key={item.id} delay={idx * 0.04}>
              <motion.article
                whileHover={reduced ? undefined : { y: -4 }}
                transition={{ duration: 0.22, ease: "easeOut" }}
                className="group flex h-full flex-col overflow-hidden rounded-[2rem] bg-surface-b-muted ring-1 ring-ink-b/12 transition-shadow hover:shadow-[0_22px_50px_-24px_rgba(5,11,30,0.3)]"
              >
                <button
                  type="button"
                  onClick={() => setLightboxIdx(idx)}
                  aria-label={`Inspect ${item.title}`}
                  className="relative aspect-[4/3.6] w-full cursor-pointer overflow-hidden bg-navy-950 text-left"
                >
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    placeholder="blur"
                    sizes="(min-width: 1024px) 380px, (min-width: 768px) 46vw, 94vw"
                    className={`object-cover transition-transform duration-500 group-hover:scale-[1.03] ${
                      item.objectPosition === "center"
                        ? "object-center"
                        : "object-top"
                    }`}
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#050b1e]/75 via-transparent to-transparent"
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-navy-950/90 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-white backdrop-blur-xs">
                    {item.highlightTag}
                  </span>
                  <span className="absolute bottom-3.5 right-3.5 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white text-navy-950 shadow-md transition group-hover:scale-105">
                    <ZoomInRoundedIcon sx={{ fontSize: 18 }} />
                  </span>
                </button>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-ink-b/55">
                      <PlaceRoundedIcon sx={{ fontSize: 14 }} />
                      <span>{item.location}</span>
                    </p>
                    <h3
                      className="mt-2 text-2xl leading-snug text-ink-b"
                      style={{ ...serif, fontWeight: 700 }}
                    >
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-ink-b/70">
                      {item.summary}
                    </p>
                  </div>
                </div>
              </motion.article>
            </FadeIn>
          ))}

          {/* Editorial Invite Card */}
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
                  Want Umasankar S to speak to your business group, trade circle,
                  or community organization in Tamil Nadu or abroad? Send a quick
                  request on WhatsApp.
                </p>
              </div>

              <div className="mt-7 space-y-3 border-t border-ink-a/15 pt-5">
                <p className="text-xs font-medium uppercase tracking-[0.14em] text-ink-a/60">
                  Madurai · 11 TN Districts · UAE · Sri Lanka · Malaysia
                </p>
                <a
                  href="#contact"
                  className="inline-flex w-full items-center justify-center rounded-full bg-ink-a px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-surface-a transition hover:opacity-85"
                >
                  Request a Group Session
                </a>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxItem && lightboxIdx !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={lightboxItem.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIdx(null)}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-navy-950/85 p-4 backdrop-blur-sm sm:p-8"
          >
            <motion.div
              initial={reduced ? false : { scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={reduced ? undefined : { scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl overflow-hidden rounded-[2rem] border border-white/20 bg-navy-950 text-white shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-white/15 px-5 py-3.5">
                <span className="text-xs font-semibold uppercase tracking-[0.16em] text-white/75">
                  Photo {lightboxIdx + 1} of {items.length} ·{" "}
                  {lightboxItem.categoryLabel}
                </span>
                <button
                  type="button"
                  onClick={() => setLightboxIdx(null)}
                  aria-label="Close photo preview"
                  className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white hover:bg-white hover:text-navy-950"
                >
                  <CloseRoundedIcon fontSize="small" />
                </button>
              </div>

              <div className="relative aspect-[4/3] w-full bg-mist sm:aspect-[16/11]">
                <Image
                  src={lightboxItem.image}
                  alt={lightboxItem.title}
                  fill
                  sizes="(min-width: 768px) 760px, 95vw"
                  className="object-contain"
                />

                {items.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={showPrev}
                      aria-label="Previous photo"
                      className="absolute left-3 top-1/2 -translate-y-1/2 cursor-pointer rounded-full bg-navy-950/85 p-2.5 text-white shadow-md backdrop-blur-xs transition hover:bg-white hover:text-navy-950"
                    >
                      <ArrowBackRoundedIcon fontSize="small" />
                    </button>
                    <button
                      type="button"
                      onClick={showNext}
                      aria-label="Next photo"
                      className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer rounded-full bg-navy-950/85 p-2.5 text-white shadow-md backdrop-blur-xs transition hover:bg-white hover:text-navy-950"
                    >
                      <ArrowForwardRoundedIcon fontSize="small" />
                    </button>
                  </>
                )}
              </div>

              <div className="border-t border-white/15 p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/60">
                  {lightboxItem.location}
                </p>
                <h3
                  className="mt-1 text-2xl text-white"
                  style={{ ...serif, fontWeight: 700 }}
                >
                  {lightboxItem.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/75">
                  {lightboxItem.summary}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
