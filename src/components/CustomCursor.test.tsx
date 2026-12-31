import { fireEvent, render } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import gsap from "gsap";
import { CustomCursor } from "./CustomCursor";

describe("CustomCursor", () => {
  it("renders the dot and ring and activates fine-pointer mode", () => {
    render(<CustomCursor />);
    expect(document.documentElement.classList.contains("has-custom-cursor")).toBe(true);
    expect(document.querySelectorAll(".cursor-dot, .cursor-ring")).toHaveLength(2);
  });

  it("follows the pointer and displays the data-cursor label", () => {
    render(<CustomCursor />);
    const button = document.createElement("button");
    button.dataset.cursor = "Explorer";
    document.body.appendChild(button);

    fireEvent.pointerMove(button, { clientX: 120, clientY: 80 });

    const ring = document.querySelector<HTMLElement>(".cursor-ring");
    expect(ring).toHaveTextContent("Explorer");
    expect(ring?.dataset.active).toBe("true");
    expect(gsap.quickTo).toHaveBeenCalledTimes(4);
    expect(gsap.set).toHaveBeenCalledWith(
      expect.anything(),
      expect.objectContaining({ x: 120, y: 80, opacity: 1 }),
    );
    document.body.removeChild(button);
  });

  it("clears active state over non-interactive elements", () => {
    render(<CustomCursor />);
    fireEvent.pointerMove(document.body, { clientX: 10, clientY: 10 });
    const ring = document.querySelector<HTMLElement>(".cursor-ring");
    expect(ring?.dataset.active).toBe("false");
    expect(ring?.textContent).toBe("");
  });

  it("does not activate on coarse pointers", () => {
    vi.mocked(window.matchMedia).mockImplementation((query: string) => ({
      matches: query.includes("reduced-motion") ? false : false,
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    }));

    render(<CustomCursor />);
    expect(document.documentElement.classList.contains("has-custom-cursor")).toBe(false);
  });

  it("does not activate when reduced motion is requested", () => {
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

    render(<CustomCursor />);
    expect(document.documentElement.classList.contains("has-custom-cursor")).toBe(false);
  });

  it("reappears after a quick leave/re-enter without needing to leave the page again", () => {
    render(<CustomCursor />);
    fireEvent.pointerMove(document.body, { clientX: 10, clientY: 10 });
    fireEvent.pointerLeave(document);
    fireEvent.pointerMove(document.body, { clientX: 40, clientY: 50 });

    expect(gsap.killTweensOf).toHaveBeenCalledWith(expect.anything(), "opacity");
    expect(gsap.set).toHaveBeenLastCalledWith(
      expect.anything(),
      expect.objectContaining({ x: 40, y: 50, opacity: 1 }),
    );
  });

  it("hides on pointer leave and cleans up on unmount", () => {
    const { unmount } = render(<CustomCursor />);
    fireEvent.pointerMove(document.body, { clientX: 10, clientY: 10 });
    fireEvent.pointerLeave(document);
    expect(gsap.to).toHaveBeenCalledWith(
      expect.anything(),
      expect.objectContaining({ opacity: 0 }),
    );

    unmount();
    expect(document.documentElement.classList.contains("has-custom-cursor")).toBe(false);
  });
});
