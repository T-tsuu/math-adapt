export const PRELOADER_SESSION_KEY = "mathadapt-preloaded";
const PRELOADER_DONE_EVENT = "mathadapt:preloader-done";

let preloaderDone = false;

/** Signal that the first-visit preloader has finished (or was skipped). */
export function notifyPreloaderDone(): void {
  preloaderDone = true;
  if (typeof window === "undefined") return;
  window.dispatchEvent(new Event(PRELOADER_DONE_EVENT));
}

/** Subscribe to preloader completion; fires immediately if already finished. */
export function onPreloaderDone(callback: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  if (preloaderDone) {
    callback();
    return () => {};
  }
  window.addEventListener(PRELOADER_DONE_EVENT, callback);
  return () => window.removeEventListener(PRELOADER_DONE_EVENT, callback);
}

/** Returns whether this browser session has already played the preloader. */
export function hasSeenPreloader(): boolean {
  try {
    return window.sessionStorage.getItem(PRELOADER_SESSION_KEY) === "1";
  } catch {
    return true;
  }
}

export function markPreloaderSeen(): void {
  try {
    window.sessionStorage.setItem(PRELOADER_SESSION_KEY, "1");
  } catch {
    // Ignore storage restrictions.
  }
}
