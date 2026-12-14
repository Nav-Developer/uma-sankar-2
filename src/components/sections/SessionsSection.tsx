"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import CheckRoundedIcon from "@mui/icons-material/CheckRounded";
import ExpandMoreRoundedIcon from "@mui/icons-material/ExpandMoreRounded";
import { SessionMode, siteConfig } from "@/data/site";
import FadeIn from "@/components/animations/FadeIn";

const serif = { fontFamily: "var(--font-bodoni), serif" };

interface SessionsSectionProps {
  onSelectMode: (mode: SessionMode) => void;
}

export default function SessionsSection({
  onSelectMode,
}: SessionsSectionProps) {
  const reduced = useReducedMotion();
  const [openFaqId, setOpenFaqId] = useState<string>(
    siteConfig.sessions.faqs[0]?.id ?? "",
  );

  const handleBookClick = (mode: SessionMode) => {
    onSelectMode(mode);
    const el = document.getElementById("contact");
    el?.scrollIntoView({
      behavior: reduced ? "auto" : "smooth",
      block: "start",
    });
  };

  return (
    <section
      id="sessions"
      className="relative border-t border-ink-b/10 bg-surface-b-muted py-20 text-ink-b transition-colors duration-300 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6">
        <FadeIn>
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-ink-b/55">
              {siteConfig.sessions.eyebrow}
            </p>
            <h2
              className="mt-3 text-4xl leading-[1.04] tracking-[-0.02em] text-ink-b md:text-6xl"
              style={{ ...serif, fontWeight: 700 }}
            >
              {siteConfig.sessions.headline}
            </h2>
            <p className="mt-4 text-xs font-semibold uppercase tracking-[0.16em] text-ink-b/55">
              {siteConfig.sessions.note}
            </p>
          </div>
        </FadeIn>

        <div className="mx-auto mt-14 grid max-w-5xl grid-cols-1 gap-7 md:grid-cols-2">
          {siteConfig.sessions.tiers.map((tier, idx) => {
            const isOffline = tier.id === "offline";
            return (
              <FadeIn key={tier.id} delay={idx * 0.06}>
                <motion.article
                  whileHover={reduced ? undefined : { y: -4 }}
                  transition={{ duration: 0.22, ease: "easeOut" }}
                  className={`flex h-full flex-col justify-between rounded-[2rem] p-8 sm:p-10 ${
                    isOffline
                      ? "bg-surface-a text-ink-a ring-1 ring-ink-a/12 shadow-[0_24px_60px_-20px_rgba(5,11,30,0.4)]"
                      : "bg-surface-b text-ink-b ring-1 ring-ink-b/12 shadow-[0_14px_38px_-20px_rgba(5,11,30,0.16)]"
                  }`}
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span
                        className={`text-xs font-semibold uppercase tracking-[0.18em] ${
                          isOffline ? "text-ink-a/65" : "text-ink-b/55"
                        }`}
                      >
                        {tier.badge}
                      </span>
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${
                          isOffline
                            ? "bg-ink-a/12 text-ink-a"
                            : "bg-surface-b-muted text-ink-b"
                        }`}
                      >
                        {tier.duration}
                      </span>
                    </div>

                    <h3
                      className={`mt-5 text-3xl ${
                        isOffline ? "text-ink-a" : "text-ink-b"
                      }`}
                      style={{ ...serif, fontWeight: 700 }}
                    >
                      {tier.title}
                    </h3>

                    <div className="mt-4 flex flex-wrap items-baseline gap-2.5">
                      <span
                        className={`text-4xl sm:text-5xl ${
                          isOffline ? "text-ink-a" : "text-ink-b"
                        }`}
                        style={{ ...serif, fontWeight: 700 }}
                      >
                        {tier.highlight}
                      </span>
                      <span
                        className={`text-xs font-semibold uppercase tracking-[0.14em] ${
                          isOffline ? "text-ink-a/60" : "text-ink-b/55"
                        }`}
                      >
                        {tier.highlightSub}
                      </span>
                    </div>

                    <p
                      className={`mt-4 text-sm leading-relaxed ${
                        isOffline ? "text-ink-a/75" : "text-ink-b/75"
                      }`}
                    >
                      {tier.description}
                    </p>

                    <ul
                      className={`mt-6 space-y-3 border-t pt-6 ${
                        isOffline ? "border-ink-a/15" : "border-ink-b/12"
                      }`}
                    >
                      {tier.highlights.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2.5 text-sm"
                        >
                          <CheckRoundedIcon
                            sx={{ fontSize: 16 }}
                            className={`mt-0.5 shrink-0 ${
                              isOffline ? "text-ink-a" : "text-ink-b"
                            }`}
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 pt-2">
                    <button
                      type="button"
                      onClick={() => handleBookClick(tier.id)}
                      className={`w-full cursor-pointer rounded-full px-6 py-3.5 text-center text-xs font-semibold uppercase tracking-[0.14em] transition hover:-translate-y-0.5 sm:text-sm ${
                        isOffline
                          ? "bg-ink-a text-surface-a hover:opacity-85"
                          : "bg-ink-b text-surface-b hover:opacity-85"
                      }`}
                    >
                      {tier.ctaLabel}
                    </button>
                  </div>
                </motion.article>
              </FadeIn>
            );
          })}
        </div>

        {/* FAQ Accordion */}
        <FadeIn delay={0.1}>
          <div className="mx-auto mt-16 max-w-3xl">
            <div className="text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-ink-b/55">
                Before You Book
              </p>
              <h3
                className="mt-2 text-3xl text-ink-b"
                style={{ ...serif, fontWeight: 700 }}
              >
                Common Questions
              </h3>
            </div>

            <div className="mt-7 space-y-3">
              {siteConfig.sessions.faqs.map((faq) => {
                const isOpen = openFaqId === faq.id;
                return (
                  <div
                    key={faq.id}
                    className="overflow-hidden rounded-2xl bg-surface-b ring-1 ring-ink-b/12"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaqId(isOpen ? "" : faq.id)}
                      aria-expanded={isOpen}
                      className="flex w-full cursor-pointer items-center justify-between gap-4 px-6 py-4 text-left transition-colors hover:bg-surface-b-muted/60"
                    >
                      <span
                        className="text-xl text-ink-b"
                        style={{ ...serif, fontWeight: 700 }}
                      >
                        {faq.question}
                      </span>
                      <ExpandMoreRoundedIcon
                        sx={{ fontSize: 22 }}
                        className={`shrink-0 text-ink-b transition-transform duration-200 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={reduced ? false : { height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={reduced ? undefined : { height: 0, opacity: 0 }}
                          transition={{ duration: 0.22 }}
                          className="overflow-hidden"
                        >
                          <p className="border-t border-ink-b/12 px-6 py-4 text-sm leading-relaxed text-ink-b/70">
                            {faq.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
