"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import ArrowUpwardRoundedIcon from "@mui/icons-material/ArrowUpwardRounded";
import ChatBubbleOutlineRoundedIcon from "@mui/icons-material/ChatBubbleOutlineRounded";
import ContrastRoundedIcon from "@mui/icons-material/ContrastRounded";
import { siteConfig } from "@/data/site";
import { usePolarity } from "@/components/ThemePolarityProvider";

export default function QuickAssistBar() {
  const [visible, setVisible] = useState(false);
  const reduced = useReducedMotion();
  const { polarity, togglePolarity } = usePolarity();
  const isLightMode = polarity === "light";

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 560);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduced ? undefined : { opacity: 0, y: 14 }}
          transition={{ duration: 0.2 }}
          className="fixed bottom-5 right-5 z-40 flex items-center gap-2"
        >
          <button
            type="button"
            onClick={togglePolarity}
            aria-pressed={isLightMode}
            aria-label="Switch background and font colors"
            title={isLightMode ? "Switch to Navy theme" : "Switch to Light theme"}
            className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-full bg-surface-b px-3.5 text-xs font-semibold text-ink-b ring-1 ring-ink-b/18 shadow-[0_14px_30px_-10px_rgba(5,11,30,0.35)] transition hover:-translate-y-0.5"
          >
            <ContrastRoundedIcon
              sx={{ fontSize: 16 }}
              className={`transition-transform duration-300 ${isLightMode ? "rotate-180" : ""}`}
            />
            <span>{isLightMode ? "Navy" : "Light"}</span>
          </button>

          <a
            href={`https://wa.me/${siteConfig.contact.whatsappDigits}`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-ink-a/25 bg-surface-a px-4 py-2.5 text-xs font-semibold tracking-wide text-ink-a shadow-[0_14px_30px_-10px_rgba(5,11,30,0.55)] transition hover:-translate-y-0.5"
          >
            <ChatBubbleOutlineRoundedIcon sx={{ fontSize: 16 }} />
            <span>WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-surface-b text-ink-b ring-1 ring-ink-b/18 shadow-[0_14px_30px_-10px_rgba(5,11,30,0.35)] transition hover:-translate-y-0.5"
          >
            <ArrowUpwardRoundedIcon fontSize="small" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
