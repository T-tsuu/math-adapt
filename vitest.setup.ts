import "@testing-library/jest-dom/vitest";
import { cleanup } from "@testing-library/react";
import { afterEach, beforeEach, vi } from "vitest";
import { resetProgressStore } from "./src/features/portal/lib/progress";

// GSAP animations are verified by their DOM/state effects; jsdom has no compositor.
vi.mock("gsap", () => {
  const quickTo = vi.fn(() => vi.fn());
  const timeline = vi.fn(() => {
    const instance: Record<string, unknown> = {};
    const chain = vi.fn(() => instance);
    instance.fromTo = chain;
    instance.to = chain;
    instance.call = chain;
    return instance;
  });
  return {
    default: {
      timeline,
      matchMedia: vi.fn(() => ({ add: vi.fn(), revert: vi.fn() })),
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

vi.mock("next/navigation", () => ({
  usePathname: () => "/dashboard",
  useParams: () => ({}),
  useRouter: () => ({ push: vi.fn(), replace: vi.fn(), back: vi.fn(), forward: vi.fn() }),
}));

afterEach(() => {
  cleanup();
  vi.clearAllMocks();
});

// Fresh matchMedia mock per test: fine pointer, no reduced motion by default.
beforeEach(() => {
  window.localStorage.clear();
  resetProgressStore();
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
