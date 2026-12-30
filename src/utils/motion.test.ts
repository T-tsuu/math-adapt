import { describe, expect, it } from "vitest";
import { clamp, getCursorLabel, getPointerTilt, mapRange } from "./motion";

describe("motion utilities", () => {
  describe("clamp", () => {
    it("returns the value when within range", () => {
      expect(clamp(5, 0, 10)).toBe(5);
    });

    it("clamps below and above bounds", () => {
      expect(clamp(-3, 0, 10)).toBe(0);
      expect(clamp(42, 0, 10)).toBe(10);
    });

    it("handles equal bounds", () => {
      expect(clamp(7, 3, 3)).toBe(3);
    });
  });

  describe("mapRange", () => {
    it("maps linearly between ranges", () => {
      expect(mapRange(5, 0, 10, 0, 100)).toBe(50);
    });

    it("clamps by default when outside the input range", () => {
      expect(mapRange(-5, 0, 10, 0, 100)).toBe(0);
      expect(mapRange(20, 0, 10, 0, 100)).toBe(100);
    });

    it("allows unclamped extrapolation", () => {
      expect(mapRange(15, 0, 10, 0, 100, false)).toBe(150);
    });

    it("handles reversed output ranges and degenerate inputs", () => {
      expect(mapRange(2, 0, 4, 10, 0)).toBe(5);
      expect(mapRange(9, 4, 4, 0, 100)).toBe(0);
    });
  });

  describe("getPointerTilt", () => {
    it("returns zero tilt at the center", () => {
      expect(getPointerTilt(50, 50, 100, 100, 8)).toEqual({
        rotateX: 0,
        rotateY: 0,
      });
    });

    it("tilts up/left at the top-left corner and down/right at the bottom-right", () => {
      expect(getPointerTilt(0, 0, 100, 100, 8)).toEqual({
        rotateX: 8,
        rotateY: -8,
      });
      expect(getPointerTilt(100, 100, 100, 100, 8)).toEqual({
        rotateX: -8,
        rotateY: 8,
      });
    });

    it("clamps out-of-bounds pointer coordinates", () => {
      expect(getPointerTilt(-200, 300, 100, 100, 5)).toEqual({
        rotateX: -5,
        rotateY: -5,
      });
    });

    it("guards against zero or negative dimensions", () => {
      expect(getPointerTilt(10, 10, 0, 100)).toEqual({ rotateX: 0, rotateY: 0 });
      expect(getPointerTilt(10, 10, 100, -5)).toEqual({ rotateX: 0, rotateY: 0 });
    });
  });

  describe("getCursorLabel", () => {
    it("trims and caps labels", () => {
      expect(getCursorLabel("  Voir  ")).toBe("Voir");
      expect(getCursorLabel("a".repeat(40))).toHaveLength(24);
    });

    it("returns an empty string for missing labels", () => {
      expect(getCursorLabel(null)).toBe("");
      expect(getCursorLabel(undefined)).toBe("");
      expect(getCursorLabel("")).toBe("");
    });
  });
});
