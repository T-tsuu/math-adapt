import { describe, expect, it } from "vitest";
import { EXERCISE_BY_ID } from "../../constants/exercises";
import { buildFallbackReply } from "./fallback";
import { buildSystemPrompt } from "./prompt";

describe("tutor prompt and fallback", () => {
  it("builds French and English system prompts with exercise context", () => {
    const exercise = EXERCISE_BY_ID["limites-01"];
    const fr = buildSystemPrompt("fr", { exercise, category: "factor" });
    const en = buildSystemPrompt("en", { exercise, category: "factor" });

    expect(fr).toContain("français");
    expect(fr).toContain("sin(3x)");
    expect(fr).toContain("factor");
    expect(en).toContain("English");
    expect(en).toContain("sin(3x)");
  });

  it("provides category-specific deterministic feedback in both languages", () => {
    const exercise = EXERCISE_BY_ID["integration-02"];
    const fr = buildFallbackReply({ language: "fr", exercise, category: "constant" });
    const en = buildFallbackReply({ language: "en", exercise, category: "constant" });

    expect(fr).toContain("constante d'intégration");
    expect(fr).toContain("Indice 1");
    expect(en).toContain("integration constant");
    expect(en).toContain("Hint 1");
  });

  it("welcomes users when no exercise context is present", () => {
    expect(buildFallbackReply({ language: "fr" })).toContain("tuteur MathAdapt");
    expect(buildFallbackReply({ language: "en" })).toContain("MathAdapt tutor");
  });
});
