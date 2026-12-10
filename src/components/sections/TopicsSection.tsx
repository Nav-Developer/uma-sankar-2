"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import ArrowOutwardRoundedIcon from "@mui/icons-material/ArrowOutwardRounded";
import CheckRoundedIcon from "@mui/icons-material/CheckRounded";
import AutorenewRoundedIcon from "@mui/icons-material/AutorenewRounded";
import { ServiceItem, SessionTopic, siteConfig } from "@/data/site";
import BitcoinEmblem from "@/components/icons/BitcoinEmblem";
import FadeIn from "@/components/animations/FadeIn";

const serif = { fontFamily: "var(--font-bodoni), serif" };

interface TopicsSectionProps {
  onSelectTopic?: (topic: SessionTopic) => void;
}

function TopicIcon({ kind }: { kind: ServiceItem["icon"] }) {
  if (kind === "bitcoin") {
    return <BitcoinEmblem className="h-7 w-7 text-ink-a" variant="outline" />;
  }

  const common = {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.7,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    className: "h-6 w-6 text-ink-a",
    "aria-hidden": true,
  };

  switch (kind) {
    case "education":
      return (
        <svg {...common}>
          <path d="M3 7l9-4 9 4-9 4-9-4Z" />
          <path d="M7 10.5v5c0 1.8 2.2 3.5 5 3.5s5-1.7 5-3.5v-5" />
          <path d="M21 9v6" />
        </svg>
      );
    case "beldex":
      return (
        <svg {...common}>
          <polygon points="12 2.5 20.5 7.5 20.5 16.5 12 21.5 3.5 16.5 3.5 7.5" />
          <circle cx="12" cy="12" r="3.2" />
        </svg>
      );
    case "global":
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="9" />
          <ellipse cx="12" cy="12" rx="4" ry="9" />
          <path d="M3.5 9.5h17M3.5 14.5h17" />
        </svg>
      );
  }
}

function FlipTopicCard({
  item,
  index,
  onBookTopic,
}: {
  item: ServiceItem;
  index: number;
  onBookTopic: (topic: SessionTopic) => void;
}) {
  const reduced = useReducedMotion();
  const [flipped, setFlipped] = useState(false);

  const toggleFlip = () => setFlipped((prev) => !prev);

  return (
    <FadeIn delay={index * 0.05}>
      <div
        className="min-h-[385px] sm:min-h-[370px]"
        style={{ perspective: "1200px" }}
      >
        <motion.div
          animate={{ rotateY: reduced ? 0 : flipped ? 180 : 0 }}
          transition={{ duration: 0.58, ease: [0.22, 1, 0.36, 1] }}
          style={{ transformStyle: "preserve-3d" }}
          className="relative h-full min-h-[385px] w-full sm:min-h-[370px]"
        >
          {/* Front: surface-a card */}
          <div
            onClick={toggleFlip}
            role="button"
            tabIndex={0}
            aria-pressed={flipped}
            aria-label={`${item.title} — click to flip for topic insights`}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                toggleFlip();
              }
            }}
            style={{
              backfaceVisibility: "hidden",
              WebkitBackfaceVisibility: "hidden",
            }}
            className={`absolute inset-0 flex cursor-pointer flex-col justify-between rounded-[2rem] border border-ink-a/15 bg-ink-a/[0.045] p-7 transition-colors duration-200 hover:border-ink-a/40 sm:p-9 ${
              flipped ? "pointer-events-none" : ""
            } ${reduced && flipped ? "hidden" : ""}`}
          >
            <div>
              <div className="flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-ink-a/20 bg-surface-a-elev">
                  <TopicIcon kind={item.icon} />
                </div>
                <span
                  className="text-3xl text-ink-a/80"
                  style={{ ...serif, fontWeight: 700 }}
                >
                  {item.index}
                </span>
              </div>

              <h3
                className="mt-7 text-2xl leading-snug text-ink-a sm:text-3xl"
                style={{ ...serif, fontWeight: 700 }}
              >
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-a/75 sm:text-base">
                {item.description}
              </p>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-ink-a/15 pt-4">
              <span className="text-xs text-ink-a/60">For: {item.whoFor}</span>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink-a">
                <span>Tap to flip</span>
                <AutorenewRoundedIcon sx={{ fontSize: 15 }} />
              </span>
            </div>
          </div>

          {/* Back: surface-b insight card */}
          <div
            onClick={toggleFlip}
            style={{
              backfaceVisibility: "hidden",
              WebkitBackfaceVisibility: "hidden",
              transform: reduced ? "none" : "rotateY(180deg)",
            }}
            className={`absolute inset-0 flex cursor-pointer flex-col justify-between rounded-[2rem] bg-surface-b p-7 text-ink-b ring-1 ring-ink-b/12 shadow-[0_24px_60px_rgba(0,0,0,0.35)] sm:p-8 ${
              !flipped ? "pointer-events-none" : ""
            } ${reduced && !flipped ? "hidden" : ""}`}
          >
            <div>
              <div className="flex items-center justify-between gap-3">
                <span className="text-xs font-semibold uppercase tracking-[0.18em] text-ink-b/60">
                  {item.index} · {item.topicValue}
                </span>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleFlip();
                  }}
                  className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-surface-b-muted px-3 py-1 text-xs font-semibold text-ink-b transition hover:bg-ink-b hover:text-surface-b"
                >
                  <AutorenewRoundedIcon sx={{ fontSize: 13 }} />
                  <span>Flip back</span>
                </button>
              </div>

              <h3
                className="mt-3 text-2xl leading-snug text-ink-b"
                style={{ ...serif, fontWeight: 700 }}
              >
                {item.backHeadline}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-ink-b/70 sm:text-sm">
                {item.backNote}
              </p>

              <ul className="mt-4 space-y-1.5 border-t border-ink-b/12 pt-3.5 text-xs text-ink-b sm:text-sm">
                {item.topicsCovered.map((point) => (
                  <li key={point} className="flex items-start gap-2">
                    <CheckRoundedIcon
                      sx={{ fontSize: 15 }}
                      className="mt-0.5 shrink-0 text-ink-b"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-4 flex items-center justify-between gap-3 border-t border-ink-b/12 pt-3.5">
              <span className="text-xs font-medium text-ink-b/55">
                Tamil or English · 1:1
              </span>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onBookTopic(item.topicValue);
                }}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-ink-b px-4 py-2 text-xs font-semibold text-surface-b transition hover:opacity-85"
              >
                <span>Discuss this 1:1</span>
                <ArrowOutwardRoundedIcon sx={{ fontSize: 14 }} />
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </FadeIn>
  );
}

export default function TopicsSection({ onSelectTopic }: TopicsSectionProps) {
  const reduced = useReducedMotion();

  const handleBookTopic = (topic: SessionTopic) => {
    onSelectTopic?.(topic);
    document
      .getElementById("contact")
      ?.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
  };

  return (
    <section
      id="services"
      className="navy-grid relative py-20 text-ink-a transition-colors duration-300 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6">
        <FadeIn>
          <div className="flex flex-col justify-between gap-6 border-b border-ink-a/15 pb-10 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-ink-a/60">
                {siteConfig.services.eyebrow}
              </p>
              <h2
                className="mt-3 text-4xl leading-[1.04] tracking-[-0.02em] text-ink-a md:text-6xl"
                style={{ ...serif, fontWeight: 700 }}
              >
                {siteConfig.services.headline}
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-ink-a/70 sm:text-base">
              Tap any card to flip it and see what we cover together — every
              session follows your real questions.
            </p>
          </div>
        </FadeIn>

        <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2">
          {siteConfig.services.items.map((item, idx) => (
            <FlipTopicCard
              key={item.id}
              item={item}
              index={idx}
              onBookTopic={handleBookTopic}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
