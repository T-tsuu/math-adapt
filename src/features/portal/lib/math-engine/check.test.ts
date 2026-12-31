import { describe, expect, it } from "vitest";
import { EXERCISES, EXERCISE_BY_ID } from "../../constants/exercises";
import { checkAnswer, checkCheckpoint, isEquivalent, normalizeTextAnswer } from "./check";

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

  it("accepts every compute exercise's canonical answer", () => {
    for (const exercise of EXERCISES.filter((item) => item.kind !== "proof")) {
      const result = checkAnswer(exercise, exercise.answer);
      expect(result.status, `${exercise.id}: ${exercise.answer}`).toBe("correct");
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
      for (const mistake of exercise.commonMistakes ?? []) {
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

  it("accepts every authored checkpoint answer", () => {
    for (const exercise of EXERCISES) {
      for (const checkpoint of exercise.checkpoints ?? []) {
        const canonical =
          checkpoint.kind === "text" ? checkpoint.answerDisplay : checkpoint.answer;
        const result = checkCheckpoint(checkpoint, canonical);
        expect(result.status, `${checkpoint.id}: ${canonical}`).toBe("correct");
      }
    }
  });

  it("verifies advanced exercises from docs/exercises.md", () => {
    expect(checkAnswer(EXERCISE_BY_ID["reels-05"], "[2, 3]").status).toBe("correct");
    expect(
      checkAnswer(EXERCISE_BY_ID["derivation-05"], "2*x*sin(x) + x^2*cos(x)").status,
    ).toBe("correct");
    expect(checkAnswer(EXERCISE_BY_ID["integration-05"], "√π").status).toBe("correct");
    expect(
      checkAnswer(
        EXERCISE_BY_ID["integration-06"],
        "(1/3)*(x^2+1)^(3/2) + C",
      ).status,
    ).toBe("correct");
    expect(
      checkAnswer(EXERCISE_BY_ID["integration-06"], "(x^2+1)^(3/2)/3").category,
    ).toBe("constant");
    expect(
      checkAnswer(EXERCISE_BY_ID["derivation-06"], "x^x*(1 + ln(x))").status,
    ).toBe("correct");
    expect(checkAnswer(EXERCISE_BY_ID["limites-05"], "exp(1)").status).toBe("correct");
    expect(checkAnswer(EXERCISE_BY_ID["limites-06"], "0.5").status).toBe("correct");
    expect(checkAnswer(EXERCISE_BY_ID["suites-06"], "√2").status).toBe("correct");
  });

  it("handles text checkpoints with aliases and accent-insensitive matching", () => {
    const cp = EXERCISE_BY_ID["reels-09"]?.checkpoints?.[0];
    expect(cp).toBeDefined();
    if (!cp) return;
    expect(checkCheckpoint(cp, "sup(A) - inf(A)").status).toBe("correct");
    expect(checkCheckpoint(cp, "SUP A – INF A").status).toBe("correct");
    expect(checkCheckpoint(cp, "sup(A) + inf(A)").status).toBe("incorrect");
    expect(normalizeTextAnswer("  $sup(A) - inf(A)$  ")).toBe("sup(a)-inf(a)");
  });
});
