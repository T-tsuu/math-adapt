import { beforeEach, describe, expect, it, vi } from "vitest";

describe("preloader utilities", () => {
  beforeEach(() => {
    vi.resetModules();
    window.sessionStorage.clear();
  });

  it("reports unseen preloader on a fresh session", async () => {
    const { hasSeenPreloader } = await import("./preloader");
    expect(hasSeenPreloader()).toBe(false);
  });

  it("marks the session as preloaded", async () => {
    const { hasSeenPreloader, markPreloaderSeen, PRELOADER_SESSION_KEY } =
      await import("./preloader");
    markPreloaderSeen();
    expect(window.sessionStorage.getItem(PRELOADER_SESSION_KEY)).toBe("1");
    expect(hasSeenPreloader()).toBe(true);
  });

  it("treats restricted session storage as already seen", async () => {
    vi.spyOn(Storage.prototype, "getItem").mockImplementation(() => {
      throw new Error("blocked");
    });
    const { hasSeenPreloader } = await import("./preloader");
    expect(hasSeenPreloader()).toBe(true);
  });

  it("notifies subscribers via a window event and fires immediately afterwards", async () => {
    const { onPreloaderDone, notifyPreloaderDone } = await import("./preloader");
    const first = vi.fn();
    const second = vi.fn();

    const unsubscribe = onPreloaderDone(first);
    notifyPreloaderDone();
    expect(first).toHaveBeenCalledTimes(1);

    unsubscribe();
    notifyPreloaderDone();
    expect(first).toHaveBeenCalledTimes(1);

    onPreloaderDone(second);
    expect(second).toHaveBeenCalledTimes(1);
  });
});
