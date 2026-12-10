"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  LocationPoint,
  ReachScope,
  SessionMode,
  siteConfig,
} from "@/data/site";
import FadeIn from "@/components/animations/FadeIn";

const serif = { fontFamily: "var(--font-bodoni), serif" };

interface ReachSectionProps {
  onSelectLocationBooking?: (mode: SessionMode, locationName?: string) => void;
}

export default function ReachSection({
  onSelectLocationBooking,
}: ReachSectionProps) {
  const reduced = useReducedMotion();
  const [scope, setScope] = useState<ReachScope>("international");
  const [selectedName, setSelectedName] = useState<string>("UAE");

  const scopeListMap: Record<ReachScope, LocationPoint[]> = {
    international: siteConfig.reach.international,
    states: siteConfig.reach.states,
    districts: siteConfig.reach.districts,
  };

  const activeList = scopeListMap[scope];
  const activePoint =
    activeList.find((item) => item.name === selectedName) ?? activeList[0];

  const handleSelectLocation = (nextScope: ReachScope, name: string) => {
    setScope(nextScope);
    setSelectedName(name);
  };

  const handleScopeTab = (nextScope: ReachScope) => {
    setScope(nextScope);
    const first = scopeListMap[nextScope][0];
    if (first) setSelectedName(first.name);
  };

  const topMarqueeItems = [
    ...siteConfig.reach.international.map((c) => `${c.name} (${c.code})`),
    ...siteConfig.reach.states.map((s) => s.name),
  ];

  const bottomMarqueeItems = siteConfig.reach.districts.map((d) => d.name);

  const hubOrigin =
    scope === "international"
      ? siteConfig.reach.internationalHub
      : scope === "states"
        ? { x: 222, y: 342 }
        : { x: 215, y: 345 };

  return (
    <section
      id="reach"
      className="navy-grid relative overflow-hidden pt-20 text-ink-a transition-colors duration-300 md:pt-28"
    >
      <div className="mx-auto max-w-7xl px-6">
        <FadeIn>
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-ink-a/60">
              {siteConfig.reach.eyebrow}
            </p>
            <h2
              className="mt-3 text-4xl leading-[1.04] tracking-[-0.02em] text-ink-a md:text-6xl"
              style={{ ...serif, fontWeight: 700 }}
            >
              {siteConfig.reach.headline}
            </h2>
          </div>
        </FadeIn>

        <div className="mt-12 grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left: Clickable Countries, States, and Districts */}
          <div className="space-y-9 lg:col-span-7">
            {/* International Countries */}
            <FadeIn delay={0.04}>
              <div className="flex items-center justify-between gap-2">
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-ink-a/65">
                  {siteConfig.reach.internationalLabel}
                </p>
                <span className="text-xs text-ink-a/55">
                  Select a corridor to inspect
                </span>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
                {siteConfig.reach.international.map((country) => {
                  const isActive =
                    scope === "international" && selectedName === country.name;
                  return (
                    <button
                      key={country.name}
                      type="button"
                      onClick={() =>
                        handleSelectLocation("international", country.name)
                      }
                      className={`cursor-pointer rounded-2xl border p-5 text-left transition-all ${
                        isActive
                          ? "border-ink-a bg-surface-b text-ink-b shadow-[0_18px_40px_-14px_rgba(0,0,0,0.35)]"
                          : "border-ink-a/15 bg-ink-a/[0.06] text-ink-a hover:border-ink-a/40 hover:bg-ink-a/[0.1]"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span
                          className={`inline-flex h-7 w-7 items-center justify-center rounded-full text-[10px] font-bold tracking-wider ${
                            isActive
                              ? "bg-ink-b text-surface-b"
                              : "bg-ink-a/12 text-ink-a"
                          }`}
                        >
                          {country.code}
                        </span>
                        <span
                          aria-hidden="true"
                          className={`h-2 w-2 rounded-full ${
                            isActive ? "bg-ink-b" : "bg-ink-a/40"
                          }`}
                        />
                      </div>
                      <p
                        className="mt-4 text-2xl"
                        style={{ ...serif, fontWeight: 700 }}
                      >
                        {country.name}
                      </p>
                      <p
                        className={`mt-1 text-xs ${
                          isActive ? "text-ink-b/65" : "text-ink-a/65"
                        }`}
                      >
                        {country.note}
                      </p>
                    </button>
                  );
                })}
              </div>
            </FadeIn>

            {/* India States */}
            <FadeIn delay={0.08}>
              <div className="flex items-center justify-between gap-2">
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-ink-a/65">
                  {siteConfig.reach.statesLabel}
                </p>
                <span className="text-xs text-ink-a/55">
                  Click any state to highlight
                </span>
              </div>

              <div className="mt-3.5 flex flex-wrap gap-2.5">
                {siteConfig.reach.states.map((state) => {
                  const isActive =
                    scope === "states" && selectedName === state.name;
                  return (
                    <button
                      key={state.name}
                      type="button"
                      onClick={() => handleSelectLocation("states", state.name)}
                      className={`cursor-pointer rounded-full border px-4 py-2 text-sm font-semibold transition-all ${
                        isActive
                          ? "border-ink-a bg-surface-b text-ink-b shadow-sm"
                          : "border-ink-a/20 bg-ink-a/[0.05] text-ink-a hover:border-ink-a/50"
                      }`}
                    >
                      {state.name}
                    </button>
                  );
                })}
              </div>
            </FadeIn>

            {/* Tamil Nadu Districts */}
            <FadeIn delay={0.12}>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-ink-a/65">
                  {siteConfig.reach.districtsLabel}
                </p>
                <span className="text-xs text-ink-a/55">
                  11 active regional circles
                </span>
              </div>

              <div className="mt-3.5 flex flex-wrap gap-2">
                {siteConfig.reach.districts.map((district) => {
                  const isActive =
                    scope === "districts" && selectedName === district.name;
                  return (
                    <button
                      key={district.name}
                      type="button"
                      onClick={() =>
                        handleSelectLocation("districts", district.name)
                      }
                      className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-semibold tracking-wide transition-all ${
                        isActive
                          ? "border-ink-a bg-surface-b text-ink-b shadow-sm"
                          : "border-ink-a/18 bg-ink-a/[0.04] text-ink-a/80 hover:border-ink-a/50 hover:text-ink-a"
                      }`}
                    >
                      {district.name}
                    </button>
                  );
                })}
              </div>
            </FadeIn>
          </div>

          {/* Right: Interactive Map Card (Surface B) */}
          <div className="lg:col-span-5">
            <FadeIn delay={0.1}>
              <div className="relative overflow-hidden rounded-[2rem] bg-surface-b p-6 text-ink-b ring-1 ring-ink-b/12 shadow-[0_24px_60px_rgba(0,0,0,0.35)] sm:p-7">
                <div
                  role="tablist"
                  aria-label="Map region view"
                  className="grid grid-cols-3 gap-1.5 rounded-2xl bg-surface-b-muted p-1"
                >
                  {(
                    [
                      { id: "international", label: "Global" },
                      { id: "states", label: "States" },
                      { id: "districts", label: "TN Districts" },
                    ] as const
                  ).map((tab) => {
                    const active = scope === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => handleScopeTab(tab.id)}
                        className={`cursor-pointer rounded-xl px-3 py-2 text-xs font-bold uppercase tracking-wider transition-all ${
                          active
                            ? "bg-ink-b text-surface-b shadow-sm"
                            : "text-ink-b/60 hover:text-ink-b"
                        }`}
                      >
                        {tab.label}
                      </button>
                    );
                  })}
                </div>

                <div className="mt-5 flex items-start justify-between gap-3 border-b border-ink-b/12 pb-4">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-ink-b/55">
                      {scope === "international"
                        ? "International Corridor"
                        : scope === "states"
                          ? "India State Network"
                          : "Tamil Nadu Circle"}
                    </p>
                    <p
                      className="mt-1 text-2xl text-ink-b"
                      style={{ ...serif, fontWeight: 700 }}
                    >
                      {activePoint.name}
                    </p>
                    {activePoint.note && (
                      <p className="mt-0.5 text-xs text-ink-b/65">
                        {activePoint.note}
                      </p>
                    )}
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    <span className="shrink-0 rounded-full bg-ink-b px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-surface-b">
                      {activePoint.isHub ? "Home Hub" : "Active"}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        const isMadurai = activePoint.name === "Madurai";
                        onSelectLocationBooking?.(
                          isMadurai ? "offline" : "online",
                          activePoint.name,
                        );
                        document
                          .getElementById("contact")
                          ?.scrollIntoView({
                            behavior: reduced ? "auto" : "smooth",
                            block: "start",
                          });
                      }}
                      className="cursor-pointer text-[11px] font-bold text-ink-b underline underline-offset-4 hover:opacity-75"
                    >
                      {activePoint.name === "Madurai"
                        ? "Meet in Madurai →"
                        : `Join Online from ${activePoint.name} →`}
                    </button>
                  </div>
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={scope}
                    initial={reduced ? false : { opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={reduced ? undefined : { opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.22 }}
                    className="relative mt-4 flex justify-center"
                  >
                    <svg
                      viewBox="0 0 420 460"
                      className="h-auto w-full max-w-[360px]"
                      role="img"
                      aria-label={`Interactive ${scope} reach map highlighting ${activePoint.name}`}
                    >
                      <defs>
                        <pattern
                          id="map-dots-navy-2"
                          width="12"
                          height="12"
                          patternUnits="userSpaceOnUse"
                        >
                          <circle
                            cx="2"
                            cy="2"
                            r="1.15"
                            fill="var(--map-dot)"
                          />
                        </pattern>
                        <radialGradient
                          id="hub-glow-navy"
                          cx="50%"
                          cy="50%"
                          r="50%"
                        >
                          <stop
                            offset="0%"
                            stopColor="var(--map-stroke)"
                          />
                          <stop offset="100%" stopColor="transparent" />
                        </radialGradient>
                      </defs>

                      <circle
                        cx={hubOrigin.x}
                        cy={hubOrigin.y}
                        r="90"
                        fill="none"
                        stroke="var(--map-dot)"
                        strokeDasharray="3 5"
                      />
                      <circle
                        cx={hubOrigin.x}
                        cy={hubOrigin.y}
                        r="165"
                        fill="none"
                        stroke="var(--map-dot)"
                        strokeDasharray="3 5"
                      />

                      {scope === "international" ? (
                        <>
                          <path
                            d="M28 84 L96 76 L124 114 L108 158 L54 166 L26 130 Z"
                            fill="url(#map-dots-navy-2)"
                            stroke="var(--map-stroke)"
                            strokeWidth="1.2"
                          />
                          <path
                            d="M174 52 L222 66 L252 108 L234 174 L210 232 L190 230 L172 176 L154 118 Z"
                            fill="url(#map-dots-navy-2)"
                            stroke="var(--map-stroke)"
                            strokeWidth="1.2"
                          />
                          <path
                            d="M232 246 L248 258 L244 282 L228 280 L226 258 Z"
                            fill="url(#map-dots-navy-2)"
                            stroke="var(--map-stroke)"
                            strokeWidth="1.2"
                          />
                          <path
                            d="M312 172 L348 188 L368 232 L352 268 L328 258 L322 212 Z"
                            fill="url(#map-dots-navy-2)"
                            stroke="var(--map-stroke)"
                            strokeWidth="1.2"
                          />
                          {activeList.map((pt) => {
                            const selected = pt.name === activePoint.name;
                            const midX = (hubOrigin.x + pt.x) / 2;
                            const midY = Math.min(hubOrigin.y, pt.y) - 42;
                            return (
                              <path
                                key={`arc-${pt.name}`}
                                d={`M${hubOrigin.x} ${hubOrigin.y} Q${midX} ${midY} ${pt.x} ${pt.y}`}
                                fill="none"
                                stroke={
                                  selected
                                    ? "var(--map-ink)"
                                    : "var(--map-dot)"
                                }
                                strokeWidth={selected ? 2.4 : 1.1}
                                strokeDasharray={selected ? undefined : "4 4"}
                              />
                            );
                          })}
                          <circle
                            cx={hubOrigin.x}
                            cy={hubOrigin.y}
                            r={4.5}
                            fill="var(--map-ink)"
                          />
                        </>
                      ) : (
                        <>
                          <path
                            d="M175 24 L212 36 L248 64 L276 92 L322 114 L344 138 L314 176 L298 228 L272 284 L244 338 L224 388 L194 440 L174 434 L154 384 L126 312 L106 244 L86 184 L64 146 L94 112 L128 96 L146 56 Z"
                            fill="url(#map-dots-navy-2)"
                            stroke="var(--map-stroke)"
                            strokeWidth="1.2"
                          />
                          <path
                            d="M108 240 Q190 220 286 246"
                            fill="none"
                            stroke="var(--map-dot)"
                            strokeDasharray="3 4"
                          />
                          <path
                            d="M132 286 Q172 340 176 426"
                            fill="none"
                            stroke="var(--map-dot)"
                            strokeDasharray="3 4"
                          />
                          {activeList.map((pt) => {
                            const selected = pt.name === activePoint.name;
                            return (
                              <line
                                key={`line-${pt.name}`}
                                x1={hubOrigin.x}
                                y1={hubOrigin.y}
                                x2={pt.x}
                                y2={pt.y}
                                stroke={
                                  selected
                                    ? "var(--map-ink)"
                                    : "var(--map-dot)"
                                }
                                strokeWidth={selected ? 2 : 0.9}
                              />
                            );
                          })}
                        </>
                      )}

                      <circle
                        cx={activePoint.x}
                        cy={activePoint.y}
                        r={26}
                        fill="url(#hub-glow-navy)"
                      />

                      {activeList.map((pt) => {
                        const selected = activePoint.name === pt.name;
                        return (
                          <g
                            key={pt.name}
                            className="cursor-pointer"
                            onClick={() => setSelectedName(pt.name)}
                          >
                            <circle
                              cx={pt.x}
                              cy={pt.y}
                              r={selected ? 6.5 : pt.isHub ? 4.8 : 3.8}
                              fill="var(--map-ink)"
                              fillOpacity={selected ? 1 : 0.55}
                            />
                            {selected && (
                              <circle
                                cx={pt.x}
                                cy={pt.y}
                                r={12}
                                fill="none"
                                stroke="var(--map-ink)"
                                strokeWidth="1.5"
                              />
                            )}
                          </g>
                        );
                      })}

                      <g
                        transform={`translate(${Math.min(Math.max(activePoint.x - 68, 12), 266)}, ${Math.max(activePoint.y - 34, 14)})`}
                      >
                        <rect
                          width="142"
                          height="24"
                          rx="12"
                          fill="var(--map-ink)"
                        />
                        <text
                          x="71"
                          y="15.5"
                          textAnchor="middle"
                          fill="var(--map-badge-fg)"
                          fontSize="10.5"
                          fontWeight="600"
                        >
                          {activePoint.name}
                        </text>
                      </g>
                    </svg>
                  </motion.div>
                </AnimatePresence>
              </div>
            </FadeIn>
          </div>
        </div>
      </div>

      {/* Dual-Direction Editorial Location Strip */}
      <div className="mt-16 space-y-3 border-y border-ink-a/15 bg-surface-a-elev py-5">
        <div className="overflow-hidden">
          <motion.div
            className="flex w-max whitespace-nowrap text-2xl text-ink-a sm:text-3xl"
            style={serif}
            animate={reduced ? undefined : { x: ["0%", "-50%"] }}
            transition={{ duration: 34, repeat: Infinity, ease: "linear" }}
          >
            {[0, 1].map((dup) => (
              <div key={dup} className="flex items-center">
                {topMarqueeItems.map((item) => (
                  <span
                    key={`${dup}-${item}`}
                    className="mx-6 inline-flex items-center gap-6"
                  >
                    <span>{item}</span>
                    <span className="h-1.5 w-1.5 rounded-full bg-ink-a/45" />
                  </span>
                ))}
              </div>
            ))}
          </motion.div>
        </div>

        <div className="overflow-hidden">
          <motion.div
            className="flex w-max whitespace-nowrap text-xs font-semibold uppercase tracking-[0.22em] text-ink-a/65 sm:text-sm"
            animate={reduced ? undefined : { x: ["-50%", "0%"] }}
            transition={{ duration: 42, repeat: Infinity, ease: "linear" }}
          >
            {[0, 1].map((dup) => (
              <div key={dup} className="flex items-center">
                {bottomMarqueeItems.map((district) => (
                  <span
                    key={`${dup}-${district}`}
                    className="mx-5 inline-flex items-center gap-5"
                  >
                    <span>{district}</span>
                    <span className="h-1 w-1 rounded-full bg-ink-a/40" />
                  </span>
                ))}
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
