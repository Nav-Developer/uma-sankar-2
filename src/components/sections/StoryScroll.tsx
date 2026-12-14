"use client";

import { useEffect, useRef, useState } from "react";
import {
  animate,
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { siteConfig } from "@/data/site";

const { story, reach } = siteConfig;
const beats = story.beats;
const serif = { fontFamily: "var(--font-bodoni), serif" };

function Count({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-15% 0px" });
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const c = animate(0, to, {
      duration: 1.6,
      ease: "easeOut",
      onUpdate: (x) => setV(Math.round(x)),
    });
    return () => c.stop();
  }, [inView, to]);
  return <span ref={ref}>{v.toLocaleString("en-IN")}</span>;
}

/**
 * Animated SVG overlay rendered inside each sticky card (behind card text).
 */
function CardOverlaySvg({
  id,
  reduced,
}: {
  id: string;
  reduced: boolean | null;
}) {
  if (id === "uncle") {
    return (
      <svg
        viewBox="0 0 260 220"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-6 -right-4 z-0 h-56 w-64 opacity-[0.14]"
      >
        <motion.circle
          cx="150"
          cy="115"
          r="74"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeDasharray="5 6"
          animate={reduced ? undefined : { rotate: 360 }}
          transition={{ duration: 36, repeat: Infinity, ease: "linear" }}
          style={{ transformOrigin: "150px 115px" }}
        />
        <motion.path
          d="M112 152 C128 124, 172 124, 188 152 Z"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinejoin="round"
          initial={reduced ? false : { pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
        />
        <motion.path
          d="M150 64 C164 88, 166 108, 150 120 C134 108, 136 88, 150 64 Z"
          fill="currentColor"
          fillOpacity="0.2"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinejoin="round"
          initial={reduced ? false : { pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.9, delay: 0.15, ease: "easeOut" }}
        />
        <motion.path
          d="M42 174 L92 146 L124 156 L194 94 L232 68"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={reduced ? false : { pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1.1, delay: 0.2, ease: "easeOut" }}
        />
      </svg>
    );
  }

  if (id === "buy-btc" || id === "sold-btc") {
    return (
      <svg
        viewBox="0 0 260 220"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-6 -right-4 z-0 h-56 w-64 opacity-[0.16]"
      >
        <motion.circle
          cx="148"
          cy="110"
          r="80"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeDasharray="5 6"
          animate={reduced ? undefined : { rotate: 360 }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          style={{ transformOrigin: "148px 110px" }}
        />
        <circle
          cx="148"
          cy="110"
          r="56"
          stroke="currentColor"
          strokeWidth="2"
        />
        <motion.path
          d="M136 78 V142 M152 78 V142 M127 88 H156 C165 88 170 93.5 170 99.5 C170 105.5 165 109.5 156 109.5 H127 M127 109.5 H159 C168 109.5 173 115 173 121.5 C173 128 168 132 159 132 H127"
          stroke="currentColor"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={reduced ? false : { pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1.1, ease: "easeOut" }}
        />
        <motion.path
          d="M28 168 C58 168, 70 132, 90 132 C110 132, 118 156, 134 156 M168 156 C186 156, 198 112, 218 112 C236 112, 240 82, 250 66"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          initial={reduced ? false : { pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1.1, delay: 0.2, ease: "easeOut" }}
        />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 260 220"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="pointer-events-none absolute -bottom-6 -right-4 z-0 h-56 w-64 opacity-[0.15]"
    >
      <motion.polygon
        points="146,42 196,71 196,129 146,158 96,129 96,71"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
        initial={reduced ? false : { pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 1, ease: "easeOut" }}
      />
      <motion.polygon
        points="146,64 176,81 176,119 146,136 116,119 116,81"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
        animate={reduced ? undefined : { scale: [1, 1.05, 1] }}
        transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
        style={{ transformOrigin: "146px 100px" }}
      />
      <circle cx="146" cy="100" r="7" fill="currentColor" />
      {[
        { x: 56, y: 60 },
        { x: 232, y: 64 },
        { x: 52, y: 150 },
        { x: 230, y: 152 },
      ].map((pt, idx) => (
        <g key={`${pt.x}-${pt.y}`}>
          <motion.line
            x1="146"
            y1="100"
            x2={pt.x}
            y2={pt.y}
            stroke="currentColor"
            strokeWidth="1.4"
            strokeDasharray="4 4"
            initial={reduced ? false : { pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, delay: 0.1 * idx }}
          />
          <circle cx={pt.x} cy={pt.y} r="6" stroke="currentColor" strokeWidth="1.8" />
        </g>
      ))}
    </svg>
  );
}

/* Chapters stack as cards (pure CSS sticky) with a scroll-reactive
   Bitcoin SVG overlay floating cleanly across the section. */
export default function StoryScroll() {
  const reduced = useReducedMotion();
  const storyRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: storyRef,
    offset: ["start 70%", "end 60%"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 24,
    mass: 0.25,
  });

  const coinRotate = useTransform(smoothProgress, [0, 1], [0, 270]);

  return (
    <div id="story">
      <section
        ref={storyRef}
        className="relative bg-surface-b px-4 pb-24 pt-24 text-ink-b transition-colors duration-300 md:px-8"
      >
        {/* Scroll-driven Bitcoin SVG overlay pinned across the story scroll */}
        <div
          aria-hidden="true"
          className="pointer-events-none sticky top-20 z-20 -mb-32 ml-auto hidden h-32 w-32 sm:block md:-mb-36 md:h-36 md:w-36"
        >
          <svg
            viewBox="0 0 140 140"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="h-full w-full text-ink-b opacity-35 drop-shadow-sm"
          >
            {/* Outer rotating dashed orbit */}
            <motion.g
              style={{
                rotate: reduced ? 0 : coinRotate,
                transformOrigin: "70px 70px",
              }}
            >
              <circle
                cx="70"
                cy="70"
                r="60"
                stroke="currentColor"
                strokeWidth="1.3"
                strokeDasharray="4 6"
              />
              <circle cx="70" cy="10" r="3" fill="currentColor" />
              <circle cx="70" cy="130" r="3" fill="currentColor" />
            </motion.g>

            {/* Scroll progress ring */}
            <circle
              cx="70"
              cy="70"
              r="46"
              stroke="currentColor"
              strokeOpacity="0.18"
              strokeWidth="2.5"
            />
            <motion.circle
              cx="70"
              cy="70"
              r="46"
              stroke="currentColor"
              strokeWidth="2.8"
              strokeLinecap="round"
              transform="rotate(-90 70 70)"
              style={{ pathLength: reduced ? 1 : smoothProgress }}
            />

            {/* Center Bitcoin glyph */}
            <circle
              cx="70"
              cy="70"
              r="28"
              fill="var(--bg-b)"
              fillOpacity="0.82"
              stroke="currentColor"
              strokeWidth="1.5"
            />
            <text
              x="70"
              y="80"
              textAnchor="middle"
              fill="currentColor"
              fontSize="28"
              fontWeight="700"
              style={serif}
            >
              ₿
            </text>
          </svg>
        </div>

        <div className="mx-auto max-w-6xl">
          <div className="mb-14 max-w-3xl px-2">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-ink-b/55">
              {story.eyebrow}
            </p>
            <h2
              className="mt-3 text-4xl leading-[1.05] tracking-[-0.01em] md:text-6xl"
              style={{ ...serif, fontWeight: 700 }}
            >
              {story.headline}
            </h2>
          </div>

          {beats.map((b, i) => (
            <article
              key={b.id}
              className={`sticky mb-6 overflow-hidden rounded-[2rem] p-8 shadow-[0_-18px_50px_rgba(5,11,30,0.18)] md:mb-10 md:p-14 ${
                i % 2 === 0
                  ? "bg-surface-a text-ink-a ring-1 ring-ink-a/10"
                  : "bg-surface-b-muted text-ink-b ring-1 ring-ink-b/12"
              }`}
              style={{ top: `calc(5.2rem + ${i * 12}px)` }}
            >
              <CardOverlaySvg id={b.id} reduced={reduced} />

              <div className="relative z-10 grid gap-10 md:grid-cols-[auto_1.2fr_1fr] md:gap-14">
                <p
                  aria-hidden
                  className="text-[6rem] font-bold leading-none opacity-90 md:text-[9rem]"
                  style={serif}
                >
                  {b.step}
                </p>

                <div>
                  <p className="text-sm opacity-60">{b.eyebrow}</p>
                  <h3
                    className="mt-3 text-3xl leading-[1.08] md:text-5xl"
                    style={{ ...serif, fontWeight: 700 }}
                  >
                    {b.headline}
                  </h3>
                  <p className="mt-5 max-w-md text-base leading-relaxed opacity-75">
                    {b.body}
                  </p>
                </div>

                <div className="flex flex-col justify-between gap-8 md:border-l md:border-current/20 md:pl-10">
                  <p
                    className="text-xl italic leading-snug md:text-2xl"
                    style={serif}
                  >
                    &ldquo;{b.takeaway}&rdquo;
                  </p>
                  <p className="text-sm font-semibold opacity-80">
                    {b.milestone}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* reach summary: slides over the last card */}
      <section className="navy-grid relative z-10 -mt-12 rounded-t-[3rem] border-t border-ink-a/10 bg-surface-a px-6 py-20 text-ink-a transition-colors duration-300 md:px-12 md:py-28">
        <div className="mx-auto max-w-6xl">
          <p className="text-sm text-ink-a/60">{story.reachCounter.label}</p>

          <div className="mt-4 grid items-end gap-12 lg:grid-cols-[1.4fr_1fr]">
            <div>
              <p
                className="text-[5.5rem] font-bold leading-none tracking-[-0.02em] sm:text-[8rem] md:text-[11rem]"
                style={serif}
              >
                <Count to={story.reachCounter.value} />
                {story.reachCounter.suffix}
              </p>
              <p className="mt-6 max-w-md text-base leading-relaxed text-ink-a/70 md:text-lg">
                {story.reachCounter.sublabel}
              </p>
            </div>

            <div className="pb-2">
              <div className="grid grid-cols-3 border-t border-ink-a/20">
                {[
                  { v: reach.international.length, l: "Countries abroad" },
                  { v: reach.states.length, l: "Indian states" },
                  { v: reach.districts.length, l: "Tamil Nadu districts" },
                ].map((s, n) => (
                  <div
                    key={s.l}
                    className={`pt-6 ${n > 0 ? "border-l border-ink-a/15 pl-5" : "pr-5"}`}
                  >
                    <p className="text-4xl font-bold md:text-5xl" style={serif}>
                      <Count to={s.v} />
                    </p>
                    <p className="mt-1.5 text-xs leading-snug text-ink-a/55">
                      {s.l}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-8">
                <a
                  href="#reach"
                  className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-ink-a/75 underline underline-offset-4 transition hover:text-ink-a"
                >
                  <span>Explore the interactive reach map →</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
