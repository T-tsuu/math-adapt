"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { getCursorLabel } from "@/utils/motion";

/** Weightless dot + trailing ring that reacts to interactive elements. */
export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring || typeof window === "undefined") return;

    const finePointer = window.matchMedia?.("(pointer: fine)").matches;
    const reducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (!finePointer || reducedMotion) return;

    document.documentElement.classList.add("has-custom-cursor");

    const moveDotX = gsap.quickTo(dot, "x", { duration: 0.1, ease: "power3.out" });
    const moveDotY = gsap.quickTo(dot, "y", { duration: 0.1, ease: "power3.out" });
    const moveRingX = gsap.quickTo(ring, "x", { duration: 0.42, ease: "power3.out" });
    const moveRingY = gsap.quickTo(ring, "y", { duration: 0.42, ease: "power3.out" });

    let visible = false;

    const show = (x: number, y: number) => {
      // Cancel any in-flight fade-out so a quick re-entry cannot be overwritten by it.
      gsap.killTweensOf([dot, ring], "opacity");
      gsap.set([dot, ring], { x, y, opacity: 1 });
      visible = true;
    };

    const onPointerMove = (event: PointerEvent) => {
      if (!visible) {
        show(event.clientX, event.clientY);
      }
      moveDotX(event.clientX);
      moveDotY(event.clientY);
      moveRingX(event.clientX);
      moveRingY(event.clientY);

      const target = event.target as Element | null;
      const labeled = target?.closest<HTMLElement>("[data-cursor]");
      const label = getCursorLabel(labeled?.dataset.cursor);
      const interactive = Boolean(labeled || target?.closest("a, button"));

      ring.dataset.active = String(interactive);
      ring.textContent = label || "";
    };

    const onPointerLeave = () => {
      visible = false;
      gsap.killTweensOf([dot, ring], "opacity");
      gsap.to([dot, ring], { opacity: 0, duration: 0.25 });
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("pointerleave", onPointerLeave);

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("pointerleave", onPointerLeave);
      document.documentElement.classList.remove("has-custom-cursor");
      gsap.killTweensOf([dot, ring]);
    };
  }, []);

  return (
    <>
      <div ref={dotRef} className="cursor-dot" aria-hidden="true" />
      <div ref={ringRef} className="cursor-ring" aria-hidden="true" />
    </>
  );
}
