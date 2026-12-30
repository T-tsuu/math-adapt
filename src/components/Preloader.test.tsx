import { render, screen } from "@testing-library/react";
import gsap from "gsap";
import { describe, expect, it, vi } from "vitest";
import { LanguageProvider } from "./LanguageProvider";
import { Preloader } from "./Preloader";

function renderPreloader(language?: "fr" | "en") {
  if (language) window.localStorage.setItem("mathadapt-lang", language);
  return render(
    <LanguageProvider>
      <Preloader />
    </LanguageProvider>,
  );
}

describe("Preloader", () => {
  it("renders the welcome logo animation on a first visit", () => {
    const { container } = renderPreloader();
    expect(screen.getByRole("status")).toHaveAttribute(
      "aria-label",
      "Bienvenue sur MathAdapt",
    );
    expect(screen.getByText("Bienvenue")).toBeInTheDocument();
    expect(container.querySelectorAll("[data-logo-letter]")).toHaveLength(9);
    expect(container.querySelector("[data-logo-path]")).toBeInTheDocument();
    expect(gsap.timeline).toHaveBeenCalled();
    expect(container.querySelector(".preloader")?.getAttribute("data-done")).toBeNull();
  });

  it("marks the session seen and hides when the timeline completes", () => {
    renderPreloader();
    const options = vi.mocked(gsap.timeline).mock.calls[0]?.[0] as
      | { onComplete?: () => void }
      | undefined;

    options?.onComplete?.();

    expect(window.sessionStorage.getItem("mathadapt-preloaded")).toBe("1");
    expect(document.querySelector(".preloader")?.getAttribute("data-done")).toBe("true");
  });

  it("skips the animation on subsequent visits in the same session", () => {
    window.sessionStorage.setItem("mathadapt-preloaded", "1");
    const { container } = renderPreloader();
    expect(gsap.timeline).not.toHaveBeenCalled();
    expect(container.querySelector(".preloader")?.getAttribute("data-done")).toBe("true");
  });

  it("skips the animation when reduced motion is preferred", () => {
    vi.mocked(window.matchMedia).mockImplementation((query: string) => ({
      matches: query.includes("reduced-motion"),
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    }));

    const { container } = renderPreloader();
    expect(gsap.timeline).not.toHaveBeenCalled();
    expect(container.querySelector(".preloader")?.getAttribute("data-done")).toBe("true");
  });

  it("uses English welcome copy when the language is English", () => {
    renderPreloader("en");
    expect(screen.getByText("Welcome")).toBeInTheDocument();
    expect(screen.getByRole("status")).toHaveAttribute(
      "aria-label",
      "Welcome to MathAdapt",
    );
  });
});
