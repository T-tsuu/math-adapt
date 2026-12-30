import "@testing-library/jest-dom/vitest";
import { cleanup } from "@testing-library/react";
import { afterEach, beforeEach, vi } from "vitest";

// GSAP animations are verified by their DOM/state effects; jsdom has no compositor.
vi.mock("gsap", () => {
  const quickTo = vi.fn(() => vi.fn());
  return {
    default: {
      registerPlugin: vi.fn(),
      context: vi.fn((fn: () => void) => {
        fn();
        return { revert: vi.fn() };
      }),
      from: vi.fn(),
      fromTo: vi.fn(),
      to: vi.fn(),
      set: vi.fn(),
      killTweensOf: vi.fn(),
      quickTo,
    },
  };
});

vi.mock("gsap/ScrollTrigger", () => ({
  ScrollTrigger: {
    create: vi.fn(() => ({ kill: vi.fn() })),
    refresh: vi.fn(),
  },
}));

afterEach(() => {
  cleanup();
  vi.clearAllMocks();
});

// Fresh matchMedia mock per test: fine pointer, no reduced motion by default.
beforeEach(() => {
  window.localStorage.clear();
  Object.defineProperty(window, "matchMedia", {
    configurable: true,
    writable: true,
    value: vi.fn().mockImplementation((query: string) => ({
      matches: query.includes("pointer: fine"),
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    })),
  });
});
