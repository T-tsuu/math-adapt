import { describe, expect, it } from "vitest";
import { EXERCISES, EXERCISE_BY_ID } from "../../constants/exercises";
import { checkAnswer, isEquivalent } from "./check";

describe("math engine", () => {
  describe("isEquivalent", () => {
    it("accepts algebraically equivalent expressions", () => {
      expect(isEquivalent("2*x+4", "2*(x+2)")).toBe(true);
      expect(isEquivalent("e^x", "exp(x)")).toBe(true);
      expect(isEquivalent("1/2+1/3", "5/6")).toBe(true);
      expect(isEquivalent("x^2", "x*x")).toBe(true);
      expect(isEquivalent("[3,5]", "[3, 5]")).toBe(true);
    });

    it("rejects non-equivalent expressions", () => {
      expect(isEquivalent("2*x+4", "2*x+5")).toBe(false);
      expect(isEquivalent("[3,5]", "[1,7]")).toBe(false);
      expect(isEquivalent("3", "4")).toBe(false);
    });
  });

  it("accepts every exercise's canonical answer", () => {
    for (const exercise of EXERCISES) {
      const result = checkAnswer(exercise, exercise.answerDisplay);
      expect(result.status, `${exercise.id}: ${exercise.answerDisplay}`).toBe("correct");
    }
  });

  it("accepts alternative equivalent forms for symbolic answers", () => {
    expect(checkAnswer(EXERCISE_BY_ID["derivation-01"], "exp(x)*(2*x+x^2)").status).toBe(
      "correct",
    );
    expect(checkAnswer(EXERCISE_BY_ID["derivation-02"], "4*3*(3*x+1)^3").status).toBe(
      "correct",
    );
    expect(checkAnswer(EXERCISE_BY_ID["reels-01"], "1.5833333333").status).toBe(
      "correct",
    );
    expect(checkAnswer(EXERCISE_BY_ID["reels-04"], "|-7| + 2³").status).toBe(
      "correct",
    );
  });

  it("classifies every authored common mistake", () => {
    for (const exercise of EXERCISES) {
      for (const mistake of exercise.commonMistakes) {
        const result = checkAnswer(exercise, mistake.answer);
        expect(result.status, `${exercise.id}: ${mistake.answer}`).toBe("incorrect");
        expect(result.category, `${exercise.id}: ${mistake.answer}`).toBe(
          mistake.category,
        );
        expect(result.message.fr.length).toBeGreaterThan(5);
        expect(result.message.en.length).toBeGreaterThan(5);
      }
    }
  });

  it("detects missing integration constant on primitives", () => {
    const result = checkAnswer(EXERCISE_BY_ID["integration-02"], "x^3/3");
    expect(result.status).toBe("incorrect");
    expect(result.category).toBe("constant");
  });

  it("handles empty and invalid syntax without throwing", () => {
    const exercise = EXERCISE_BY_ID["reels-02"];
    expect(checkAnswer(exercise, "").status).toBe("invalid");
    expect(checkAnswer(exercise, "   ").status).toBe("invalid");
    const syntax = checkAnswer(exercise, "2x + + * )");
    expect(syntax.status).toBe("invalid");
    expect(syntax.category).toBe("syntax");
  });

  it("falls back to a generic algebra error on unknown wrong answers", () => {
    const result = checkAnswer(EXERCISE_BY_ID["reels-02"], "42");
    expect(result.status).toBe("incorrect");
    expect(result.category).toBe("algebra");
    expect(result.expected).toBe("x = 7");
  });

  it("detects an opposite-sign answer generically", () => {
    const result = checkAnswer(EXERCISE_BY_ID["limites-01"], "-3");
    expect(result.status).toBe("incorrect");
    expect(result.category).toBe("sign");
  });
});
