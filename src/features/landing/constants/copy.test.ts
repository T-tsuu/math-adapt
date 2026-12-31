import { describe, expect, it } from "vitest";
import { COPY, SHOW_HERO_EYEBROW } from "./copy";

describe("landing copy", () => {
  it("keeps the hero eyebrow disabled but available to restore", () => {
    expect(SHOW_HERO_EYEBROW).toBe(false);
    expect(COPY.fr.hero.eyebrow).toBe("ANALYSE 1 · L1 S1 · ALGÉRIE");
    expect(COPY.en.hero.eyebrow).toBe("ANALYSE 1 · YEAR 1 · ALGERIA");
  });
  it("provides both French and English with identical structure", () => {
    expect(Object.keys(COPY)).toEqual(["fr", "en"]);
    expect(Object.keys(COPY.fr)).toEqual(Object.keys(COPY.en));
    expect(COPY.fr.hero).toHaveProperty("titleAccent");
    expect(COPY.en.hero).toHaveProperty("titleAccent");
  });

  it("has 4 loop steps and 6 chapters in both languages", () => {
    for (const lang of ["fr", "en"] as const) {
      expect(COPY[lang].loop.steps).toHaveLength(4);
      expect(COPY[lang].chapters.items).toHaveLength(6);
      expect(COPY[lang].rail).toHaveLength(4);
    }
    expect(COPY.fr.chapters.items.map((item) => item.slug)).toEqual(
      COPY.en.chapters.items.map((item) => item.slug),
    );
    expect(COPY.fr.chapters.items[0].slug).toBe("reels-ensembles");
  });

  it("contains no empty strings", () => {
    const collect = (value: unknown): string[] => {
      if (typeof value === "string") return [value];
      if (Array.isArray(value)) return value.flatMap(collect);
      if (value && typeof value === "object") {
        return Object.values(value).flatMap(collect);
      }
      return [];
    };
    for (const lang of ["fr", "en"] as const) {
      const strings = collect(COPY[lang]);
      expect(strings.length).toBeGreaterThan(30);
      expect(strings.every((s) => s.trim().length > 0)).toBe(true);
    }
  });

  it("uses French as the primary/default copy", () => {
    expect(COPY.fr.hero.titleTop).toBe("Les maths,");
    expect(COPY.fr.hero.titleAccent).toBe("enfin comprises.");
  });
});
