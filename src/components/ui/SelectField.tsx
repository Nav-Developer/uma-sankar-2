"use client";

import { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import ExpandMoreRoundedIcon from "@mui/icons-material/ExpandMoreRounded";
import CheckRoundedIcon from "@mui/icons-material/CheckRounded";

interface SelectFieldProps<T extends string> {
  id?: string;
  label: string;
  value: T;
  options: readonly T[];
  onChange: (value: T) => void;
}

export default function SelectField<T extends string>({
  id,
  label,
  value,
  options,
  onChange,
}: SelectFieldProps<T>) {
  const reduced = useReducedMotion();
  const generatedId = useId();
  const triggerId = id ?? generatedId;
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: MouseEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("mousedown", onPointerDown);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("mousedown", onPointerDown);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div ref={rootRef} className="relative">
      <label
        htmlFor={triggerId}
        className="block text-xs font-semibold uppercase tracking-[0.16em] text-ink-b/70"
      >
        {label}
      </label>

      <button
        id={triggerId}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        className={`light-field mt-2 flex cursor-pointer items-center justify-between gap-3 text-left ${
          open ? "ring-2 ring-ink-b/25" : ""
        }`}
      >
        <span className="truncate font-medium text-ink-b">{value}</span>
        <ExpandMoreRoundedIcon
          sx={{ fontSize: 20 }}
          className={`shrink-0 text-ink-b/70 transition-transform duration-200 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.ul
            role="listbox"
            aria-labelledby={triggerId}
            initial={reduced ? false : { opacity: 0, y: -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduced ? undefined : { opacity: 0, y: -4, scale: 0.98 }}
            transition={{ duration: 0.16, ease: "easeOut" }}
            className="absolute left-0 right-0 z-30 mt-2 max-h-60 overflow-auto rounded-2xl bg-surface-b p-1.5 text-ink-b ring-1 ring-ink-b/18 shadow-[0_20px_50px_rgba(5,11,30,0.35)]"
          >
            {options.map((opt) => {
              const selected = opt === value;
              return (
                <li key={opt} role="option" aria-selected={selected}>
                  <button
                    type="button"
                    onClick={() => {
                      onChange(opt);
                      setOpen(false);
                    }}
                    className={`flex w-full cursor-pointer items-center justify-between gap-2 rounded-xl px-3.5 py-2.5 text-left text-sm transition-colors ${
                      selected
                        ? "bg-ink-b font-semibold text-surface-b"
                        : "text-ink-b/80 hover:bg-surface-b-muted hover:text-ink-b"
                    }`}
                  >
                    <span className="truncate">{opt}</span>
                    {selected && (
                      <CheckRoundedIcon
                        sx={{ fontSize: 16 }}
                        className="shrink-0"
                      />
                    )}
                  </button>
                </li>
              );
            })}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}
