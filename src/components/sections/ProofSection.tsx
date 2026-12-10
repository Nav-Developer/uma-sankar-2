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
import { siteConfig, TestimonialItem } from "@/data/site";
import FadeIn from "@/components/animations/FadeIn";

const serif = { fontFamily: "var(--font-bodoni), serif" };

function Count({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-15% 0px" });
  const [v, setV] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const c = animate(0, to, {
      duration: 1.5,
      ease: "easeOut",
      onUpdate: (x) => setV(Math.round(x)),
    });
    return () => c.stop();
  }, [inView, to]);

  return (
    <span ref={ref}>
      {v.toLocaleString("en-IN")}
      {suffix}
    </span>
  );
}

function EditorialReviewCard({
  item,
  index,
}: {
  item: TestimonialItem;
  index: number;
}) {
  const isLeft = index % 2 === 0;

  return (
    <li
      className={`relative mb-8 pl-12 md:w-1/2 md:pl-0 ${
        isLeft ? "md:pr-12" : "md:ml-auto md:pl-12"
      }`}
    >
      {/* Spine node */}
      <motion.span
        aria-hidden="true"
        initial={{ scale: 0 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ type: "spring", stiffness: 360, damping: 20 }}
        className={`absolute left-[11px] top-9 z-10 h-3.5 w-3.5 rounded-full border-2 border-surface-b bg-ink-b ring-4 ring-ink-b/15 ${
          isLeft ? "md:left-auto md:-right-[7px]" : "md:left-[-7px]"
        }`}
      />

      <motion.article
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="rounded-[2rem] bg-surface-b-muted p-6 text-ink-b ring-1 ring-ink-b/12 shadow-[0_14px_34px_-18px_rgba(5,11,30,0.16)] sm:p-7"
      >
        <header className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span
              aria-hidden="true"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-ink-b text-lg font-bold text-surface-b"
              style={serif}
            >
              {item.name.charAt(0).toUpperCase()}
            </span>
            <div>
              <p
                className="text-xl leading-tight text-ink-b"
                style={{ ...serif, fontWeight: 700 }}
              >
                {item.name}
              </p>
              <p className="text-xs text-ink-b/60">{item.location}</p>
            </div>
          </div>

          <span className="rounded-full bg-surface-b px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-ink-b ring-1 ring-ink-b/12">
            {item.sessionType}
          </span>
        </header>

        <p className="mt-5 text-sm leading-relaxed text-ink-b/80 sm:text-base">
          &ldquo;{item.quote}&rdquo;
        </p>
      </motion.article>
    </li>
  );
}

export default function ProofSection() {
  const reduced = useReducedMotion();
  const pathRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: pathRef,
    offset: ["start 70%", "end 65%"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 24,
    mass: 0.3,
  });

  const markerTop = useTransform(
    smoothProgress,
    (v) => `${Math.min(Math.max(v, 0), 1) * 100}%`,
  );

  return (
    <section
      id="proof"
      className="relative bg-surface-b py-20 text-ink-b transition-colors duration-300 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6">
        <FadeIn>
          <div className="flex flex-col justify-between gap-6 border-b border-ink-b/12 pb-10 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-ink-b/55">
                {siteConfig.proof.eyebrow}
              </p>
              <h2
                className="mt-3 text-4xl leading-[1.04] tracking-[-0.02em] text-ink-b md:text-6xl"
                style={{ ...serif, fontWeight: 700 }}
              >
                <span
                  className="italic text-ink-b/60"
                  style={{ fontWeight: 400 }}
                >
                  <Count
                    to={siteConfig.proof.counterValue}
                    suffix={siteConfig.proof.counterSuffix}
                  />
                </span>{" "}
                {siteConfig.proof.headline}
              </h2>
            </div>

            <div className="max-w-xs space-y-1.5 text-xs leading-relaxed text-ink-b/60">
              <p className="font-bold uppercase tracking-[0.18em] text-ink-b">
                Education · Clarity · Trust
              </p>
              <p>{siteConfig.proof.placeholderNote}</p>
            </div>
          </div>
        </FadeIn>

        {/* Zig-Zag Scroll-Tracked Editorial Path */}
        <div ref={pathRef} className="relative mt-14">
          <div
            aria-hidden="true"
            className="absolute bottom-4 left-[17px] top-4 w-0.5 bg-ink-b/15 md:left-1/2 md:-translate-x-1/2"
          >
            {!reduced && (
              <motion.div
                style={{ scaleY: smoothProgress, transformOrigin: "top" }}
                className="h-full w-full bg-ink-b"
              />
            )}
          </div>

          {!reduced && (
            <motion.div
              aria-hidden="true"
              style={{ top: markerTop }}
              className="pointer-events-none absolute left-[17px] z-20 -translate-x-1/2 -translate-y-1/2 md:left-1/2"
            >
              <span className="flex h-5 w-5 items-center justify-center rounded-full border-2 border-surface-b bg-ink-b shadow-md">
                <span className="h-2 w-2 rounded-full bg-surface-b" />
              </span>
            </motion.div>
          )}

          <ol className="relative z-10">
            {siteConfig.proof.testimonials.map((item, idx) => (
              <EditorialReviewCard key={item.id} item={item} index={idx} />
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
