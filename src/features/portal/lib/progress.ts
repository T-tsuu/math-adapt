import { EXERCISES, getChapterExercises } from "../constants/exercises";
import type { ChapterSlug, ErrorCategory } from "../types/exercise";

export const PROGRESS_STORAGE_KEY = "mathadapt-progress-v1";

export interface Attempt {
  exerciseId: string;
  correct: boolean;
  category?: ErrorCategory;
  answer: string;
  hintsUsed: number;
  at: number;
}

export interface ExerciseState {
  solved: boolean;
  attempts: number;
  correctCount: number;
  lastCategory?: ErrorCategory;
  nextReviewAt?: number;
  intervalDays: number;
}

export interface ProgressState {
  attempts: Attempt[];
  exercises: Record<string, ExerciseState>;
}

export const EMPTY_PROGRESS: ProgressState = {
  attempts: [],
  exercises: {},
};

const DAY_MS = 24 * 60 * 60 * 1000;
const INTERVALS_DAYS = [1, 3, 7];

/** Pure reducer for recording a submitted attempt and scheduling its next review. */
export function applyAttempt(
  state: ProgressState,
  attempt: Omit<Attempt, "at">,
  now = Date.now(),
): ProgressState {
  const previous = state.exercises[attempt.exerciseId] ?? {
    solved: false,
    attempts: 0,
    correctCount: 0,
    intervalDays: 0,
  };
  const recorded: Attempt = { ...attempt, at: now };

  const correctCount = previous.correctCount + (attempt.correct ? 1 : 0);
  const intervalIndex = Math.min(correctCount - 1, INTERVALS_DAYS.length - 1);
  const intervalDays = attempt.correct
    ? INTERVALS_DAYS[Math.max(0, intervalIndex)]
    : 0;

  const next: ExerciseState = {
    solved: previous.solved || attempt.correct,
    attempts: previous.attempts + 1,
    correctCount,
    lastCategory: attempt.correct ? undefined : attempt.category,
    intervalDays,
    nextReviewAt: attempt.correct
      ? now + intervalDays * DAY_MS
      : now,
  };

  return {
    attempts: [...state.attempts, recorded].slice(-200),
    exercises: { ...state.exercises, [attempt.exerciseId]: next },
  };
}

export function chapterMastery(
  state: ProgressState,
  chapter: ChapterSlug,
): number {
  const list = getChapterExercises(chapter);
  if (list.length === 0) return 0;
  const solved = list.filter((exercise) => state.exercises[exercise.id]?.solved).length;
  return Math.round((solved / list.length) * 100);
}

export function overallMastery(state: ProgressState): number {
  if (EXERCISES.length === 0) return 0;
  const solved = EXERCISES.filter((exercise) => state.exercises[exercise.id]?.solved)
    .length;
  return Math.round((solved / EXERCISES.length) * 100);
}

export function reviewQueue(state: ProgressState, now: number): string[] {
  return Object.entries(state.exercises)
    .filter(([, value]) => value.nextReviewAt !== undefined && value.nextReviewAt <= now)
    .sort((a, b) => (a[1].nextReviewAt ?? 0) - (b[1].nextReviewAt ?? 0))
    .map(([id]) => id);
}

export function errorBreakdown(state: ProgressState): Record<ErrorCategory, number> {
  const counts: Record<ErrorCategory, number> = {
    syntax: 0,
    sign: 0,
    factor: 0,
    constant: 0,
    "chain-rule": 0,
    algebra: 0,
    domain: 0,
    method: 0,
  };
  for (const attempt of state.attempts) {
    if (!attempt.correct && attempt.category) counts[attempt.category] += 1;
  }
  return counts;
}

export function loadProgress(): ProgressState {
  try {
    const raw = window.localStorage.getItem(PROGRESS_STORAGE_KEY);
    if (!raw) return EMPTY_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<ProgressState>;
    if (!Array.isArray(parsed.attempts) || !parsed.exercises) return EMPTY_PROGRESS;
    return {
      attempts: parsed.attempts.slice(-200),
      exercises: parsed.exercises,
    };
  } catch {
    return EMPTY_PROGRESS;
  }
}

export function saveProgress(state: ProgressState): void {
  try {
    window.localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage restrictions.
  }
}

export function clearProgress(): void {
  try {
    window.localStorage.removeItem(PROGRESS_STORAGE_KEY);
  } catch {
    // Ignore storage restrictions.
  }
}

// External store consumed via useSyncExternalStore so SSR and hydration agree.
let currentProgress: ProgressState = EMPTY_PROGRESS;
let hydrated = false;
const listeners = new Set<() => void>();

export function subscribeProgress(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function getProgressSnapshot(): ProgressState {
  if (typeof window === "undefined") return EMPTY_PROGRESS;
  if (!hydrated) {
    currentProgress = loadProgress();
    hydrated = true;
  }
  return currentProgress;
}

export function getServerProgressSnapshot(): ProgressState {
  return EMPTY_PROGRESS;
}

export function setProgressState(next: ProgressState): void {
  currentProgress = next;
  hydrated = true;
  saveProgress(next);
  listeners.forEach((listener) => listener());
}

/** Test helper: clears the in-memory store between test cases. */
export function resetProgressStore(): void {
  currentProgress = EMPTY_PROGRESS;
  hydrated = false;
  listeners.clear();
}
