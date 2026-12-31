import { beforeEach, describe, expect, it, vi } from "vitest";
import { EXERCISES, getChapterExercises } from "../constants/exercises";
import {
  applyAttempt,
  chapterMastery,
  clearProgress,
  EMPTY_PROGRESS,
  errorBreakdown,
  getProgressSnapshot,
  getServerProgressSnapshot,
  loadProgress,
  overallMastery,
  PROGRESS_STORAGE_KEY,
  resetProgressStore,
  reviewQueue,
  saveProgress,
  setProgressState,
  subscribeProgress,
  type ProgressState,
} from "./progress";

const NOW = 1_700_000_000_000;

describe("progress store", () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it("starts empty with zero mastery", () => {
    expect(overallMastery(EMPTY_PROGRESS)).toBe(0);
    expect(chapterMastery(EMPTY_PROGRESS, "derivation")).toBe(0);
    expect(reviewQueue(EMPTY_PROGRESS, NOW)).toEqual([]);
    expect(errorBreakdown(EMPTY_PROGRESS).factor).toBe(0);
  });

  it("records attempts and computes mastery by chapter and overall", () => {
    let state: ProgressState = EMPTY_PROGRESS;
    const derivation = EXERCISES.filter((e) => e.chapter === "derivation");

    state = applyAttempt(
      state,
      {
        exerciseId: derivation[0].id,
        correct: true,
        answer: derivation[0].answer,
        hintsUsed: 0,
      },
      NOW,
    );
    expect(chapterMastery(state, "derivation")).toBe(
      Math.round((1 / getChapterExercises("derivation").length) * 100),
    );
    expect(overallMastery(state)).toBe(Math.round((1 / EXERCISES.length) * 100));
  });

  it("schedules spaced reviews on success and immediate review on error", () => {
    let state = applyAttempt(
      EMPTY_PROGRESS,
      { exerciseId: "limites-01", correct: true, answer: "3", hintsUsed: 0 },
      NOW,
    );
    expect(state.exercises["limites-01"].intervalDays).toBe(1);
    expect(state.exercises["limites-01"].nextReviewAt).toBe(NOW + 86_400_000);
    expect(reviewQueue(state, NOW)).toEqual([]);
    expect(reviewQueue(state, NOW + 86_400_000)).toEqual(["limites-01"]);

    state = applyAttempt(
      state,
      {
        exerciseId: "limites-01",
        correct: false,
        category: "factor",
        answer: "1",
        hintsUsed: 1,
      },
      NOW + 10_000,
    );
    expect(state.exercises["limites-01"].solved).toBe(true);
    expect(state.exercises["limites-01"].lastCategory).toBe("factor");
    expect(reviewQueue(state, NOW + 10_000)).toEqual(["limites-01"]);
    expect(errorBreakdown(state).factor).toBe(1);
  });

  it("caps stored attempts at 200", () => {
    let state = EMPTY_PROGRESS;
    for (let i = 0; i < 230; i++) {
      state = applyAttempt(
        state,
        { exerciseId: "reels-02", correct: false, answer: "x", hintsUsed: 0 },
        NOW + i,
      );
    }
    expect(state.attempts).toHaveLength(200);
  });

  it("persists, loads, and clears progress in localStorage", () => {
    const state = applyAttempt(
      EMPTY_PROGRESS,
      { exerciseId: "reels-02", correct: true, answer: "7", hintsUsed: 0 },
      NOW,
    );
    saveProgress(state);
    expect(window.localStorage.getItem(PROGRESS_STORAGE_KEY)).toContain("reels-02");
    expect(loadProgress()).toEqual(state);

    clearProgress();
    expect(loadProgress()).toEqual(EMPTY_PROGRESS);
  });

  it("keeps the server snapshot empty while the client snapshot loads storage", () => {
    const state = applyAttempt(
      EMPTY_PROGRESS,
      { exerciseId: "reels-02", correct: true, answer: "7", hintsUsed: 0 },
      NOW,
    );
    saveProgress(state);

    expect(getServerProgressSnapshot()).toEqual(EMPTY_PROGRESS);
    const listener = vi.fn();
    const unsubscribe = subscribeProgress(listener);
    expect(getProgressSnapshot()).toEqual(state);
    expect(getProgressSnapshot()).toBe(getProgressSnapshot()); // stable reference

    setProgressState(EMPTY_PROGRESS);
    expect(listener).toHaveBeenCalledTimes(1);
    unsubscribe();
    resetProgressStore();
    expect(getProgressSnapshot()).toEqual(EMPTY_PROGRESS);
  });

  it("ignores corrupted storage data and storage errors", () => {
    window.localStorage.setItem(PROGRESS_STORAGE_KEY, "{not json");
    expect(loadProgress()).toEqual(EMPTY_PROGRESS);

    vi.spyOn(Storage.prototype, "getItem").mockImplementation(() => {
      throw new Error("blocked");
    });
    expect(loadProgress()).toEqual(EMPTY_PROGRESS);
  });
});
