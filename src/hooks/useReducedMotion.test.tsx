import { act, renderHook } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { useReducedMotion } from "./useReducedMotion";

function mockMatchMedia(matches: boolean, mediaQueryList?: Partial<MediaQueryList>) {
  const removeEventListener = vi.fn();
  const addEventListener = vi.fn();
  vi.mocked(window.matchMedia).mockImplementation((query: string) => ({
    matches,
    media: query,
    onchange: null,
    addListener: vi.fn(),
    removeListener: vi.fn(),
    addEventListener,
    removeEventListener,
    dispatchEvent: vi.fn(),
    ...mediaQueryList,
  }));
  return { addEventListener, removeEventListener };
}

describe("useReducedMotion", () => {
  it("defaults to false when the preference is not reduced", () => {
    const { result } = renderHook(() => useReducedMotion());
    expect(result.current).toBe(false);
  });

  it("reads the initial media query match", () => {
    mockMatchMedia(true);
    const { result } = renderHook(() => useReducedMotion());
    expect(result.current).toBe(true);
  });

  it("updates live when the preference changes and removes its listener", () => {
    const state = { matches: false };
    let listener: ((event: MediaQueryListEvent) => void) | undefined;
    const { removeEventListener } = mockMatchMedia(false, {
      get matches() {
        return state.matches;
      },
      addEventListener: vi.fn((_type, cb) => {
        listener = cb as (event: MediaQueryListEvent) => void;
      }),
    });

    const { result, unmount } = renderHook(() => useReducedMotion());
    expect(result.current).toBe(false);

    act(() => {
      state.matches = true;
      listener?.({ matches: true } as MediaQueryListEvent);
    });
    expect(result.current).toBe(true);

    unmount();
    expect(removeEventListener).toHaveBeenCalledWith("change", expect.any(Function));
  });
});
