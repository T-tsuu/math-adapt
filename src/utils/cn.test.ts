import { describe, expect, it } from "vitest";
import { cn } from "./cn";

describe("cn", () => {
  it("merges class names and resolves Tailwind conflicts", () => {
    expect(cn("px-2", "px-4", "text-ink")).toBe("px-4 text-ink");
  });

  it("handles conditional and falsy inputs", () => {
    expect(cn("a", false && "b", undefined, null, ["c", "d"])).toBe("a c d");
  });
});
