"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

export type Polarity = "dark" | "light";

interface PolarityContextValue {
  polarity: Polarity;
  togglePolarity: () => void;
}

const PolarityContext = createContext<PolarityContextValue>({
  polarity: "dark",
  togglePolarity: () => {},
});

const STORAGE_KEY = "uma-polarity";

export function ThemePolarityProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [polarity, setPolarity] = useState<Polarity>("dark");

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === "light" || saved === "dark") {
        document.documentElement.dataset.polarity = saved;
        queueMicrotask(() => setPolarity(saved));
      }
    } catch {}
  }, []);

  const togglePolarity = useCallback(() => {
    setPolarity((prev) => {
      const next: Polarity = prev === "dark" ? "light" : "dark";
      document.documentElement.dataset.polarity = next;
      try {
        localStorage.setItem(STORAGE_KEY, next);
      } catch {}
      return next;
    });
  }, []);

  return (
    <PolarityContext.Provider value={{ polarity, togglePolarity }}>
      {children}
    </PolarityContext.Provider>
  );
}

export function usePolarity() {
  return useContext(PolarityContext);
}
