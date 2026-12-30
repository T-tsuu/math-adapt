import { describe, expect, it } from "vitest";
import { normalizeMathInput } from "./normalize";

describe("normalizeMathInput", () => {
  it("returns empty string for blank input", () => {
    expect(normalizeMathInput("   ")).toBe("");
  });

  it("maps unicode math symbols", () => {
    expect(normalizeMathInput("2x² − 3 × π ÷ 2")).toBe("2*x^2-3*pi/2");
    expect(normalizeMathInput("|−7| + 2³")).toBe("abs(-7)+2^3");
    expect(normalizeMathInput("√(x + 1)")).toBe("sqrt(x+1)");
    expect(normalizeMathInput("√4")).toBe("sqrt(4)");
  });

  it("adds implicit multiplication", () => {
    expect(normalizeMathInput("3x + 1")).toBe("3*x+1");
    expect(normalizeMathInput("2(x + 1)")).toBe("2*(x+1)");
    expect(normalizeMathInput("(x+1)(x-1)")).toBe("(x+1)*(x-1)");
  });

  it("keeps function names intact", () => {
    expect(normalizeMathInput("sin(3x)/x")).toBe("sin(3*x)/x");
    expect(normalizeMathInput("exp(x) + cos(2x)")).toBe("exp(x)+cos(2*x)");
    expect(normalizeMathInput("ln(x^2 + 1)")).toBe("log(x^2+1)");
  });

  it("extracts the right-hand side of an equation", () => {
    expect(normalizeMathInput("f'(x) = 2*x")).toBe("2*x");
    expect(normalizeMathInput("x = 7")).toBe("7");
  });

  it("preserves interval matrices", () => {
    expect(normalizeMathInput("[3, 5]")).toBe("[3,5]");
  });
});
