import { describe, expect, it } from "vitest";
import { CHAPTERS, CHAPTER_BY_SLUG, EXERCISES, EXERCISE_BY_ID, getChapterExercises } from "./exercises";

describe("exercise catalogue", () => {
  it("has 6 chapters with 4 exercises each (24 total)", () => {
    expect(CHAPTERS).toHaveLength(6);
    expect(EXERCISES).toHaveLength(24);
    for (const chapter of CHAPTERS) {
      expect(getChapterExercises(chapter.slug)).toHaveLength(4);
      expect(CHAPTER_BY_SLUG[chapter.slug]).toBe(chapter);
    }
  });

  it("uses unique IDs and complete bilingual text", () => {
    const ids = new Set(EXERCISES.map((exercise) => exercise.id));
    expect(ids.size).toBe(EXERCISES.length);

    for (const exercise of EXERCISES) {
      expect(ids.has(exercise.id)).toBe(true);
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

  it("gives every difficulty level and error category at least one exercise", () => {
    expect(new Set(EXERCISES.map((e) => e.difficulty)).size).toBe(3);
    const categories = new Set(
      EXERCISES.flatMap((e) => e.commonMistakes.map((m) => m.category)),
    );
    expect(categories.size).toBeGreaterThanOrEqual(5);
  });
});
