"use client";

import { createContext, useCallback, useSyncExternalStore } from "react";
import {
  applyAttempt,
  clearProgress,
  EMPTY_PROGRESS,
  getProgressSnapshot,
  getServerProgressSnapshot,
  setProgressState,
  subscribeProgress,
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
  // useSyncExternalStore guarantees the first client render uses the server snapshot,
  // avoiding hydration mismatches when localStorage already contains progress.
  const progress = useSyncExternalStore(
    subscribeProgress,
    getProgressSnapshot,
    getServerProgressSnapshot,
  );

  const recordAttempt = useCallback((attempt: Omit<Attempt, "at">) => {
    setProgressState(applyAttempt(getProgressSnapshot(), attempt));
  }, []);

  const resetProgress = useCallback(() => {
    clearProgress();
    setProgressState(EMPTY_PROGRESS);
  }, []);

  return (
    <ProgressContext.Provider value={{ progress, recordAttempt, resetProgress }}>
      {children}
    </ProgressContext.Provider>
  );
}
