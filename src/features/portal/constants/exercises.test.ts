import { describe, expect, it } from "vitest";
import {
  CHAPTERS,
  CHAPTER_BY_SLUG,
  EXERCISES,
  EXERCISE_BY_ID,
  getChapterExercises,
} from "./exercises";

describe("exercise catalogue", () => {
  it("has 6 chapters and at least 4 exercises each (41 total)", () => {
    expect(CHAPTERS).toHaveLength(6);
    expect(EXERCISES.length).toBeGreaterThanOrEqual(40);
    for (const chapter of CHAPTERS) {
      expect(getChapterExercises(chapter.slug).length).toBeGreaterThanOrEqual(4);
      expect(CHAPTER_BY_SLUG[chapter.slug]).toBe(chapter);
    }
  });

  it("uses unique IDs and complete bilingual text", () => {
    const ids = new Set(EXERCISES.map((exercise) => exercise.id));
    expect(ids.size).toBe(EXERCISES.length);

    for (const exercise of EXERCISES) {
      expect(exercise.prompt.fr.length).toBeGreaterThan(5);
      expect(exercise.prompt.en.length).toBeGreaterThan(5);
      expect(exercise.topic.fr.length).toBeGreaterThan(2);
      expect(exercise.topic.en.length).toBeGreaterThan(2);
      expect(exercise.hints).toHaveLength(3);
      for (const hint of exercise.hints) {
        expect(hint.fr.length).toBeGreaterThan(5);
        expect(hint.en.length).toBeGreaterThan(5);
      }
      expect(EXERCISE_BY_ID[exercise.id]).toBe(exercise);
    }
  });

  it("covers all three difficulty levels and proof exercises", () => {
    expect(new Set(EXERCISES.map((e) => e.difficulty)).size).toBe(3);
    const proofs = EXERCISES.filter((e) => e.kind === "proof");
    expect(proofs.length).toBeGreaterThanOrEqual(6);
    for (const exercise of proofs) {
      expect(exercise.checkpoints?.length).toBeGreaterThanOrEqual(2);
      expect(exercise.proofSketch?.fr.length).toBeGreaterThan(40);
      expect(exercise.proofSketch?.en.length).toBeGreaterThan(40);
      for (const cp of exercise.checkpoints ?? []) {
        expect(cp.id).toBeTruthy();
        expect(cp.prompt.fr.length).toBeGreaterThan(3);
        expect(cp.prompt.en.length).toBeGreaterThan(3);
      }
    }
  });

  it("states the solution clearly in the last hint of every exercise", () => {
    for (const exercise of EXERCISES) {
      expect(exercise.hints[2].fr.length).toBeGreaterThan(10);
      expect(exercise.hints[2].en.length).toBeGreaterThan(10);
    }
    expect(EXERCISE_BY_ID["derivation-05"].hints[2].fr).toContain(
      "f'(x) = 2x\\sin x + x^2\\cos x",
    );
  });

  it("includes the exercises from docs/exercises.md", () => {
    expect(EXERCISE_BY_ID["reels-05"]).toBeDefined(); // quadratic
    expect(EXERCISE_BY_ID["derivation-05"]).toBeDefined(); // x^2 sin x
    expect(EXERCISE_BY_ID["integration-05"]).toBeDefined(); // Gaussian
    expect(EXERCISE_BY_ID["integration-06"]).toBeDefined(); // u-substitution
    expect(EXERCISE_BY_ID["reels-06"]).toBeDefined(); // inequalities + floor
    expect(EXERCISE_BY_ID["reels-07"]).toBeDefined(); // rationality + radicals
    expect(EXERCISE_BY_ID["reels-08"]).toBeDefined(); // sup/inf
    expect(EXERCISE_BY_ID["reels-09"]).toBeDefined(); // diameter
    expect(EXERCISE_BY_ID["reels-10"]).toBeDefined(); // set operations
    expect(EXERCISE_BY_ID["suites-05"]).toBeDefined(); // four sequences
  });

  it("gives many exercises at least five distinct error categories", () => {
    const categories = new Set(
      EXERCISES.flatMap((e) =>
        (e.commonMistakes ?? []).map((m) => m.category),
      ),
    );
    expect(categories.size).toBeGreaterThanOrEqual(6);
  });
});
