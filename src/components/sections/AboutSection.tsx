"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import CheckRoundedIcon from "@mui/icons-material/CheckRounded";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import ArrowOutwardRoundedIcon from "@mui/icons-material/ArrowOutwardRounded";
import assests from "@/assets";
import { siteConfig } from "@/data/site";
import BitcoinEmblem from "@/components/icons/BitcoinEmblem";
import FadeIn from "@/components/animations/FadeIn";

const serif = { fontFamily: "var(--font-bodoni), serif" };

const SPEAKER_MODES = [
  {
    id: "keynotes",
    label: "Keynote Talks",
    summary:
      "Addressing live seminar halls and leadership gatherings on Bitcoin fundamentals, Beldex privacy tech, and real-world blockchain utility.",
  },
  {
    id: "advisory",
    label: "1:1 Advisory",
    summary:
      "Private, unhurried sessions for founders, professionals, and families — answering hard questions directly without hype or sales pressure.",
  },
  {
    id: "global",
    label: "Global Network",
    summary:
      "Working with learners and business owners across India, UAE, Sri Lanka, and Malaysia to build grounded understanding of digital assets.",
  },
] as const;

const ECOSYSTEM_NOTES = {
  beldex: {
    badge: "Privacy Ecosystem",
    title: siteConfig.about.coinHighlight.name,
    body: siteConfig.about.coinHighlight.note,
    points: [
      "Confidential transactions & privacy tools",
      "BChat & BelNet real-world utility walkthrough",
      "Spotting official links vs fake lookalikes",
    ],
  },
  bitcoin: {
    badge: "Sound Money Core",
    title: "Bitcoin — Fixed 21M Foundation",
    body: "Before exploring any other coin, every learner should understand why Bitcoin exists, how 4-year cycles behave, and how to hold safely without panic.",
    points: [
      "21 million hard cap explained simply",
      "Self-custody & hardware/wallet safety",
      "Thinking in years instead of daily price noise",
    ],
  },
};

const CALL_STEPS = [
  {
    step: "01",
    label: "Share your questions",
    detail:
      "Tell me if you are a beginner, a Bitcoin holder, or exploring Beldex — online worldwide or in person.",
  },
  {
    step: "02",
    label: "Plain-word talk",
    detail:
      "We spend 45–60 minutes going step by step without rushing, jargon, or sales pressure.",
  },
  {
    step: "03",
    label: "Clear next steps",
    detail:
      "You leave knowing what to study, what risks to avoid, and how to stay safe on your own.",
  },
];

const WHAT_I_DO = [
  "Break down Bitcoin & Beldex clearly for global and local learners",
  "Cover real wallet safety & risk hygiene before any capital is put in",
  "Answer every question openly for individuals, founders, and teams",
];

const WHAT_I_NEVER_DO = [
  "Never collect investment funds or manage your money",
  "Never ask for your wallet PIN, password, or seed phrase",
  "Never promise guaranteed profits or quick returns",
];

function HandwrittenSignature() {
  return (
    <div className="pt-1" aria-label="Handwritten signature of Umasankar S">
      <svg
        viewBox="0 0 280 70"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-12 w-48 text-ink-b"
        role="img"
        aria-label="Umasankar S signature"
      >
        <path
          d="M18 46C22 24 27 14 29 14C31 14 24 44 33 48C42 52 53 26 57 18C60 12 52 44 59 46C65 48 70 34 75 33C80 32 78 46 84 46C90 46 95 33 101 34C106 35 104 45 110 45C116 45 123 32 130 34C135 35 131 46 139 45C148 44 156 18 164 16C171 14 159 45 168 46C176 47 182 32 189 34C194 35 191 45 198 45C205 45 212 33 218 34C223 35 220 45 227 44C234 43 242 20 248 16C252 14 241 44 252 42C258 41 264 36 270 33"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M28 58C86 53 168 51 258 55"
          stroke="currentColor"
          strokeOpacity="0.45"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
      <p className="mt-1 text-xs font-semibold uppercase tracking-[0.18em] text-ink-b/55">
        {siteConfig.brand.fullName} · {siteConfig.brand.location}
      </p>
    </div>
  );
}

export default function AboutSection() {
  const reduced = useReducedMotion();
  const [speakerIdx, setSpeakerIdx] = useState(0);
  const [coinTab, setCoinTab] = useState<"beldex" | "bitcoin">("beldex");
  const [activeStep, setActiveStep] = useState(0);

  const activeEcosystem = ECOSYSTEM_NOTES[coinTab];
  const activeSpeakerMode = SPEAKER_MODES[speakerIdx];

  return (
    <section
      id="about"
      className="relative bg-surface-b py-20 text-ink-b transition-colors duration-300 md:py-28"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-12 px-6 lg:grid-cols-12 lg:gap-14">
        {/* Left column */}
        <div className="space-y-7 lg:col-span-7">
          <FadeIn>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-ink-b/55">
              {siteConfig.about.eyebrow}
            </p>
            <h2
              className="mt-3 text-4xl leading-[1.04] tracking-[-0.02em] md:text-6xl"
              style={{ ...serif, fontWeight: 700 }}
            >
              Global perspective.{" "}
              <span
                className="italic text-ink-b/55"
                style={{ fontWeight: 400 }}
              >
                Grounded honesty.
              </span>
            </h2>
          </FadeIn>

          {/* Speaker & advisory focus */}
          <FadeIn delay={0.05}>
            <div className="rounded-3xl bg-surface-b-muted p-5 ring-1 ring-ink-b/12 sm:p-6">
              <div
                role="tablist"
                aria-label="Speaker and advisory focus"
                className="flex flex-wrap gap-2"
              >
                {SPEAKER_MODES.map((mode, idx) => {
                  const selected = speakerIdx === idx;
                  return (
                    <button
                      key={mode.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setSpeakerIdx(idx)}
                      className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                        selected
                          ? "bg-ink-b text-surface-b"
                          : "bg-surface-b text-ink-b/65 hover:text-ink-b"
                      }`}
                    >
                      {mode.label}
                    </button>
                  );
                })}
              </div>

              <AnimatePresence mode="wait">
                <motion.p
                  key={activeSpeakerMode.id}
                  initial={reduced ? false : { opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduced ? undefined : { opacity: 0, y: -4 }}
                  transition={{ duration: 0.18 }}
                  className="mt-4 text-sm leading-relaxed text-ink-b/80 sm:text-base"
                >
                  {activeSpeakerMode.summary}
                </motion.p>
              </AnimatePresence>
            </div>
          </FadeIn>

          <FadeIn delay={0.08}>
            <div className="space-y-4">
              {siteConfig.about.paragraphs.map((paragraph) => (
                <p
                  key={paragraph}
                  className="max-w-2xl text-base leading-relaxed text-ink-b/75 sm:text-lg"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </FadeIn>

          {/* Interactive BELDEX / Bitcoin focus switcher */}
          <FadeIn delay={0.1}>
            <div className="rounded-[2rem] bg-surface-b p-6 ring-1 ring-ink-b/14 shadow-[0_18px_45px_-24px_rgba(5,11,30,0.2)] sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-ink-b/60">
                  <BitcoinEmblem className="h-4 w-4 text-ink-b" variant="outline" />
                  {activeEcosystem.badge}
                </span>

                <div
                  role="tablist"
                  aria-label="Focus coin overview"
                  className="inline-flex rounded-full bg-surface-b-muted p-1 text-xs font-semibold"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={coinTab === "beldex"}
                    onClick={() => setCoinTab("beldex")}
                    className={`cursor-pointer rounded-full px-4 py-1.5 transition ${
                      coinTab === "beldex"
                        ? "bg-ink-b text-surface-b"
                        : "text-ink-b/60 hover:text-ink-b"
                    }`}
                  >
                    BELDEX
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={coinTab === "bitcoin"}
                    onClick={() => setCoinTab("bitcoin")}
                    className={`cursor-pointer rounded-full px-4 py-1.5 transition ${
                      coinTab === "bitcoin"
                        ? "bg-ink-b text-surface-b"
                        : "text-ink-b/60 hover:text-ink-b"
                    }`}
                  >
                    Bitcoin
                  </button>
                </div>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={coinTab}
                  initial={reduced ? false : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduced ? undefined : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.2 }}
                >
                  <h3
                    className="mt-4 text-2xl leading-snug text-ink-b md:text-3xl"
                    style={{ ...serif, fontWeight: 700 }}
                  >
                    {activeEcosystem.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-b/70">
                    {activeEcosystem.body}
                  </p>
                  <ul className="mt-5 grid grid-cols-1 gap-2.5 border-t border-ink-b/12 pt-4 text-xs font-medium text-ink-b/80 sm:grid-cols-3">
                    {activeEcosystem.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-1.5">
                        <CheckRoundedIcon
                          sx={{ fontSize: 15 }}
                          className="mt-0.5 shrink-0 text-ink-b"
                        />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </AnimatePresence>
            </div>
          </FadeIn>

          {/* Ground Rules */}
          <FadeIn delay={0.12}>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-3xl bg-surface-b-muted p-6 ring-1 ring-ink-b/12">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-ink-b">
                  What we do in a session
                </p>
                <ul className="mt-4 space-y-2.5 text-xs leading-relaxed text-ink-b/80 sm:text-sm">
                  {WHAT_I_DO.map((line) => (
                    <li key={line} className="flex items-start gap-2">
                      <CheckRoundedIcon
                        sx={{ fontSize: 16 }}
                        className="mt-0.5 shrink-0 text-ink-b"
                      />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-3xl bg-surface-a p-6 text-ink-a ring-1 ring-ink-a/12">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-ink-a/65">
                  My personal boundary
                </p>
                <ul className="mt-4 space-y-2.5 text-xs leading-relaxed text-ink-a/85 sm:text-sm">
                  {WHAT_I_NEVER_DO.map((line) => (
                    <li key={line} className="flex items-start gap-2">
                      <CloseRoundedIcon
                        sx={{ fontSize: 16 }}
                        className="mt-0.5 shrink-0 text-ink-a/60"
                      />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={0.14}>
            <HandwrittenSignature />
          </FadeIn>
        </div>

        {/* Right column: portrait + interactive 3-step call flow */}
        <div className="space-y-6 lg:col-span-5">
          <FadeIn delay={0.08}>
            <motion.div
              whileHover={reduced ? undefined : { y: -4 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="group relative overflow-hidden rounded-[2rem] bg-navy-950 shadow-[0_24px_60px_-20px_rgba(5,11,30,0.45)]"
            >
              <div className="relative aspect-[4/4.8] w-full overflow-hidden">
                <Image
                  src={assests.images.me4}
                  alt="Umasankar S, Crypto Strategist and World Business Mentor"
                  fill
                  placeholder="blur"
                  sizes="(min-width: 1024px) 460px, 92vw"
                  className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#050b1e]/90 via-[#050b1e]/20 to-transparent"
                />
              </div>

              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/75">
                  {siteConfig.brand.wordmark} · Field &amp; Community
                </p>
                <p
                  className="mt-1 text-2xl text-white"
                  style={{ ...serif, fontWeight: 700 }}
                >
                  {siteConfig.about.posterCaption}
                </p>
              </div>
            </motion.div>
          </FadeIn>

          <FadeIn delay={0.12}>
            <div className="rounded-[2rem] bg-surface-b-muted p-6 ring-1 ring-ink-b/12">
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-ink-b/60">
                  How a 1:1 Call Works
                </p>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-ink-b underline-offset-4 hover:underline"
                >
                  <span>Book now</span>
                  <ArrowOutwardRoundedIcon sx={{ fontSize: 13 }} />
                </a>
              </div>

              <div className="mt-4 grid grid-cols-3 gap-1.5 rounded-2xl bg-surface-b p-1 ring-1 ring-ink-b/12">
                {CALL_STEPS.map((item, idx) => {
                  const selected = activeStep === idx;
                  return (
                    <button
                      key={item.step}
                      type="button"
                      onClick={() => setActiveStep(idx)}
                      className={`cursor-pointer rounded-xl px-2 py-2 text-center text-xs font-semibold transition ${
                        selected
                          ? "bg-ink-b text-surface-b"
                          : "text-ink-b/60 hover:text-ink-b"
                      }`}
                    >
                      {item.step} · {item.label.split(" ")[0]}
                    </button>
                  );
                })}
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={CALL_STEPS[activeStep].step}
                  initial={reduced ? false : { opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduced ? undefined : { opacity: 0, y: -4 }}
                  transition={{ duration: 0.18 }}
                  className="mt-4 rounded-2xl bg-surface-b p-4 ring-1 ring-ink-b/12"
                >
                  <p
                    className="text-xl text-ink-b"
                    style={{ ...serif, fontWeight: 700 }}
                  >
                    {CALL_STEPS[activeStep].label}
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-ink-b/70 sm:text-sm">
                    {CALL_STEPS[activeStep].detail}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
