"use client";

import { createContext, useCallback, useEffect, useState } from "react";
import {
  applyAttempt,
  clearProgress,
  EMPTY_PROGRESS,
  loadProgress,
  saveProgress,
  type Attempt,
  type ProgressState,
} from "../lib/progress";

export interface ProgressContextValue {
  progress: ProgressState;
  recordAttempt: (attempt: Omit<Attempt, "at">) => void;
  resetProgress: () => void;
}

export const ProgressContext = createContext<ProgressContextValue | null>(null);

export function ProgressProvider({ children }: { children: React.ReactNode }) {
  const [progress, setProgress] = useState<ProgressState>(EMPTY_PROGRESS);

  useEffect(() => {
    // Defer hydration one tick to avoid a synchronous setState in the effect body.
    const timer = window.setTimeout(() => setProgress(loadProgress()), 0);
    return () => window.clearTimeout(timer);
  }, []);

  const recordAttempt = useCallback((attempt: Omit<Attempt, "at">) => {
    setProgress((previous) => {
      const next = applyAttempt(previous, attempt);
      saveProgress(next);
      return next;
    });
  }, []);

  const resetProgress = useCallback(() => {
    clearProgress();
    setProgress(EMPTY_PROGRESS);
  }, []);

  return (
    <ProgressContext.Provider value={{ progress, recordAttempt, resetProgress }}>
      {children}
    </ProgressContext.Provider>
  );
}
