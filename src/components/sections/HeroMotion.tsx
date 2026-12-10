"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import assests from "@/assets";
import { siteConfig } from "@/data/site";

const { hero, contact, brand } = siteConfig;
const WHATSAPP = `https://wa.me/${contact.whatsappDigits}`;
const serif = { fontFamily: "var(--font-bodoni), serif" };

/* The selling point: crypto jargon, said plainly. */
const PLAIN = [
  {
    term: "Blockchain",
    plain: "A shared record book that no single person can quietly edit.",
  },
  {
    term: "Wallet",
    plain:
      "An app that holds the keys to your coins, not the coins themselves.",
  },
  {
    term: "Seed phrase",
    plain: "The master key to your wallet. You never share it with anyone.",
  },
  {
    term: "Privacy coin",
    plain: "Digital money designed to keep your transactions confidential.",
  },
];

const TICKER = [
  "Bitcoin",
  "Beldex",
  "Privacy",
  "Tamil and English",
  "No fund handling",
  "No fixed-return promises",
];

export default function HeroMotion() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => setI((n) => (n + 1) % PLAIN.length), 4200);
    return () => clearInterval(id);
  }, [paused]);

  return (
    <>
      <section
        id="top"
        className="navy-grid relative isolate min-h-screen overflow-hidden bg-surface-a text-ink-a transition-colors duration-300"
      >
        <div className="mx-auto grid min-h-screen max-w-7xl items-center gap-14 px-6 pb-20 pt-32 lg:grid-cols-[1.1fr_0.9fr]">
          {/* ---------- words ---------- */}
          <div>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8 }}
              className="text-sm text-ink-a/60"
            >
              {hero.eyebrow}
            </motion.p>

            <h1
              className="mt-5 text-[clamp(3.4rem,8.6vw,7.6rem)] leading-[0.96] tracking-[-0.02em]"
              style={{ ...serif, fontWeight: 700 }}
            >
              <span className="block overflow-hidden pb-1">
                <motion.span
                  className="block"
                  initial={{ y: "105%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
                >
                  {hero.headlineLines[0]}
                </motion.span>
              </span>
              <span className="block overflow-hidden pb-3">
                <motion.span
                  className="block italic text-ink-a/55"
                  style={{ fontWeight: 400 }}
                  initial={{ y: "105%" }}
                  animate={{ y: 0 }}
                  transition={{
                    duration: 0.9,
                    delay: 0.12,
                    ease: [0.76, 0, 0.24, 1],
                  }}
                >
                  {hero.headlineLines[1]}
                </motion.span>
              </span>
            </h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="mt-6 max-w-lg text-base leading-relaxed text-ink-a/70 sm:text-lg"
            >
              {hero.tagline}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.75 }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <a
                href="#sessions"
                className="rounded-full bg-ink-a px-7 py-3.5 text-sm font-semibold text-surface-a transition hover:opacity-85"
              >
                {hero.primaryCta}
              </a>
              <a
                href={WHATSAPP}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-ink-a/35 px-7 py-3.5 text-sm font-semibold transition hover:bg-ink-a hover:text-surface-a"
              >
                {hero.secondaryCta}
              </a>
            </motion.div>
          </div>

          {/* ---------- portrait + floating plain-words card ---------- */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto w-full max-w-[440px] lg:max-w-none"
          >
            <div className="relative mx-auto aspect-[4/5] w-full max-w-[460px] overflow-hidden rounded-[2rem] bg-surface-a-elev ring-1 ring-ink-a/20 shadow-[0_28px_70px_-22px_rgba(5,11,30,0.45)]">
              <Image
                src={assests.images.me}
                alt={hero.portraitAlt}
                fill
                priority
                placeholder="blur"
                sizes="(min-width:1024px) 460px, 90vw"
                className="object-cover object-top"
              />
              <div className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-[#050b1e]/90 via-[#050b1e]/35 to-transparent" />
              <div className="absolute bottom-5 left-6">
                <p className="text-2xl text-white" style={serif}>
                  {brand.wordmark}
                </p>
                <p className="text-xs text-white/75">{brand.title}</p>
              </div>
            </div>

            {/* the floating card */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={() => setPaused(false)}
              className="absolute -bottom-6 left-0 right-0 mx-auto w-[88%] sm:-left-6 sm:right-auto sm:mx-0 sm:w-[300px] lg:-left-14"
            >
              <div className="rounded-2xl bg-surface-b p-5 text-ink-b ring-1 ring-ink-b/10 shadow-[0_24px_60px_rgba(0,0,0,0.35)]">
                <p className="text-xs text-ink-b/55">In plain words</p>
                <div className="relative mt-2 min-h-[104px]">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.25 }}
                    >
                      <p
                        className="text-2xl"
                        style={{ ...serif, fontWeight: 700 }}
                      >
                        {PLAIN[i].term}
                      </p>
                      <p className="mt-1.5 text-sm leading-relaxed text-ink-b/70">
                        {PLAIN[i].plain}
                      </p>
                    </motion.div>
                  </AnimatePresence>
                </div>
                <div className="mt-3 flex gap-1.5">
                  {PLAIN.map((p, n) => (
                    <button
                      key={p.term}
                      type="button"
                      onClick={() => setI(n)}
                      aria-label={p.term}
                      className={`h-1.5 cursor-pointer rounded-full transition-all ${
                        n === i ? "w-6 bg-ink-b" : "w-1.5 bg-ink-b/25"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <div className="overflow-hidden border-y border-ink-b/10 bg-surface-b py-4 text-ink-b transition-colors duration-300">
        <motion.div
          className="flex w-max whitespace-nowrap text-xl"
          style={serif}
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 36, repeat: Infinity, ease: "linear" }}
        >
          {[0, 1].map((dup) => (
            <div key={dup} className="flex">
              {TICKER.map((t) => (
                <span
                  key={`${dup}-${t}`}
                  className="mx-8 flex items-center gap-8"
                >
                  {t}
                  <span className="h-1 w-1 rounded-full bg-ink-b/50" />
                </span>
              ))}
            </div>
          ))}
        </motion.div>
      </div>
    </>
  );
}
