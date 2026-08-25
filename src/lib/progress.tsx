"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

type ProgressState = {
  xp: number;
  visited: string[];
  quizBest: number;
};

const STORAGE_KEY = "evals-academy-progress";

const defaultState: ProgressState = { xp: 0, visited: [], quizBest: 0 };

type ProgressContextValue = {
  state: ProgressState;
  visit: (slug: string, xp?: number) => void;
  addXp: (amount: number) => void;
  setQuizBest: (score: number) => void;
  reset: () => void;
};

const ProgressContext = createContext<ProgressContextValue | null>(null);

export function ProgressProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<ProgressState>(defaultState);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    // One-time hydration from localStorage on mount — an external system read,
    // not a derived-state effect, so a single synchronous setState here is intentional.
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      // eslint-disable-next-line react-hooks/set-state-in-effect
      if (raw) setState(JSON.parse(raw));
    } catch {
      // ignore
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore
    }
  }, [state, hydrated]);

  const visit = useCallback((slug: string, xp: number = 10) => {
    setState((prev) => {
      if (prev.visited.includes(slug)) return prev;
      return { ...prev, visited: [...prev.visited, slug], xp: prev.xp + xp };
    });
  }, []);

  const addXp = useCallback((amount: number) => {
    setState((prev) => ({ ...prev, xp: prev.xp + amount }));
  }, []);

  const setQuizBest = useCallback((score: number) => {
    setState((prev) => (score > prev.quizBest ? { ...prev, quizBest: score } : prev));
  }, []);

  const reset = useCallback(() => setState(defaultState), []);

  const value = useMemo(
    () => ({ state, visit, addXp, setQuizBest, reset }),
    [state, visit, addXp, setQuizBest, reset]
  );

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>;
}

export function useProgress() {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error("useProgress must be used within ProgressProvider");
  return ctx;
}

export function levelForXp(xp: number) {
  const levels = [
    { min: 0, name: "Curious Newcomer", emoji: "🌱" },
    { min: 40, name: "Eval Apprentice", emoji: "🔧" },
    { min: 90, name: "Trajectory Tracker", emoji: "🧭" },
    { min: 150, name: "Guardrail Guardian", emoji: "🛡️" },
    { min: 220, name: "Eval Architect", emoji: "🏗️" },
    { min: 300, name: "Eval Grandmaster", emoji: "🧬" },
  ];
  let current = levels[0];
  for (const l of levels) {
    if (xp >= l.min) current = l;
  }
  const idx = levels.indexOf(current);
  const next = levels[idx + 1];
  return { ...current, next };
}
