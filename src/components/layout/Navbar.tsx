"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import ContrastRoundedIcon from "@mui/icons-material/ContrastRounded";
import { siteConfig } from "@/data/site";
import { usePolarity } from "@/components/ThemePolarityProvider";

const { brand, nav, contact } = siteConfig;
const serif = { fontFamily: "var(--font-bodoni), serif" };

export default function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [active, setActive] = useState<string>("");
  const lastY = useRef(0);
  const { polarity, togglePolarity } = usePolarity();

  // floating bar tucks away on scroll down, returns on scroll up
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setHidden(y > lastY.current && y > 240);
      lastY.current = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!isHome) return;
    const els = nav
      .map((n) => document.getElementById(n.sectionId))
      .filter(Boolean) as HTMLElement[];
    if (!els.length) return;
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [isHome]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const isLightMode = polarity === "light";

  return (
    <>
      <div className="pointer-events-none fixed inset-x-0 top-4 z-50 flex justify-center px-4">
        <motion.header
          initial={{ y: -80, opacity: 0 }}
          animate={{ y: hidden && !open ? -110 : 0, opacity: 1 }}
          transition={{ type: "spring", stiffness: 260, damping: 28 }}
          className="pointer-events-auto flex w-full max-w-6xl items-center justify-between gap-2 rounded-full bg-surface-b/92 py-2 pl-5 pr-2 text-ink-b shadow-[0_12px_40px_rgba(5,11,30,0.3)] ring-1 ring-ink-b/12 backdrop-blur-xl transition-colors duration-300"
        >
          <Link
            href="/"
            className="flex shrink-0 items-baseline gap-2.5"
            aria-label="Home"
          >
            <span
              className="text-xl text-ink-b"
              style={{ ...serif, fontWeight: 700 }}
            >
              {brand.wordmark}
            </span>
            <span className="hidden text-xs text-ink-b/55 xl:block">
              {brand.title}
            </span>
          </Link>

          <nav className="hidden items-center gap-0.5 lg:flex" aria-label="Main">
            {nav.map((n) => {
              const isActive = isHome && active === n.sectionId;
              const href = isHome ? n.href : `/${n.href}`;
              return (
                <Link
                  key={n.href}
                  href={href}
                  className={`relative rounded-full px-3.5 py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? "text-surface-b"
                      : "text-ink-b/60 hover:text-ink-b"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 rounded-full bg-ink-b"
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 34,
                      }}
                    />
                  )}
                  <span className="relative">{n.label}</span>
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={togglePolarity}
              aria-pressed={isLightMode}
              title="Switch background and text colors"
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-ink-b/20 bg-surface-b-muted px-3.5 py-2 text-xs font-semibold text-ink-b transition hover:bg-ink-b hover:text-surface-b"
            >
              <ContrastRoundedIcon
                sx={{ fontSize: 15 }}
                className={`transition-transform duration-300 ${isLightMode ? "rotate-180" : ""}`}
              />
              <span className="hidden sm:inline">
                {isLightMode ? "Navy" : "Light"}
              </span>
            </button>

            <Link
              href={isHome ? "#sessions" : "/#sessions"}
              className="hidden rounded-full bg-ink-b px-5 py-2.5 text-sm font-semibold text-surface-b transition hover:opacity-85 sm:block"
            >
              Book a session
            </Link>

            <button
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              className="grid h-10 w-10 place-items-center rounded-full bg-ink-b text-surface-b lg:hidden"
            >
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                <path
                  d="M2 6h14M2 12h14"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </div>
        </motion.header>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[70] flex flex-col bg-surface-a px-6 pb-8 pt-4 text-ink-a"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.45, ease: [0.76, 0, 0.24, 1] }}
          >
            <div className="flex h-12 items-center justify-between">
              <span className="text-2xl" style={{ ...serif, fontWeight: 700 }}>
                {brand.wordmark}
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={togglePolarity}
                  aria-pressed={isLightMode}
                  className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-full bg-ink-a/12 px-3.5 text-xs font-semibold text-ink-a"
                >
                  <ContrastRoundedIcon
                    sx={{ fontSize: 15 }}
                    className={isLightMode ? "rotate-180" : ""}
                  />
                  <span>{isLightMode ? "Navy" : "Light"}</span>
                </button>
                <button
                  onClick={() => setOpen(false)}
                  aria-label="Close menu"
                  className="grid h-11 w-11 place-items-center rounded-full bg-ink-a/10"
                >
                  <svg width="18" height="18" viewBox="0 0 20 20" fill="none">
                    <path
                      d="M3 3l14 14M17 3L3 17"
                      stroke="currentColor"
                      strokeWidth="1.7"
                      strokeLinecap="round"
                    />
                  </svg>
                </button>
              </div>
            </div>
            <ul className="mt-10 flex-1">
              {nav.map((n) => (
                <li key={n.href} className="border-b border-ink-a/15">
                  <Link
                    href={isHome ? n.href : `/${n.href}`}
                    onClick={() => setOpen(false)}
                    className={`block py-4 text-4xl ${isHome && active === n.sectionId ? "text-ink-a" : "text-ink-a/55"}`}
                    style={serif}
                  >
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="space-y-3">
              <Link
                href={isHome ? "#sessions" : "/#sessions"}
                onClick={() => setOpen(false)}
                className="block rounded-full bg-ink-a py-3.5 text-center text-sm font-semibold text-surface-a"
              >
                Book a session
              </Link>
              <a
                href={`mailto:${contact.email}`}
                onClick={() => setOpen(false)}
                className="block rounded-full border border-ink-a/30 py-3.5 text-center text-sm font-semibold"
              >
                Email {contact.email}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
