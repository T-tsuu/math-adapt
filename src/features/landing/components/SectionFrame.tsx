"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "@/hooks/useReducedMotion";

gsap.registerPlugin(ScrollTrigger);

interface SectionFrameProps {
  id?: string;
  tone?: "cream-0" | "cream-2" | "ink";
  layer?: number;
  className?: string;
  children: React.ReactNode;
}

const TONES = {
  "cream-0": "bg-cream-0",
  "cream-2": "bg-cream-2",
  ink: "bg-ink text-cream-0",
};

/** Overlapping cream sheet with scroll-linked float-in and background parallax. */
export function SectionFrame({
  id,
  tone = "cream-0",
  layer = 1,
  className = "",
  children,
}: SectionFrameProps) {
  const ref = useRef<HTMLElement>(null);
  const orbRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !ref.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ref.current,
        { y: 72, rotate: layer % 2 === 0 ? 0.8 : -0.8, opacity: 0.55 },
        {
          y: 0,
          rotate: 0,
          opacity: 1,
          duration: 1.05,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ref.current,
            start: "top 90%",
            toggleActions: "play none none reverse",
          },
        },
      );

      if (orbRef.current) {
        gsap.to(orbRef.current, {
          y: -110,
          ease: "none",
          scrollTrigger: {
            trigger: ref.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });
      }
    }, ref);

    return () => ctx.revert();
  }, [reducedMotion, layer]);

  return (
    <section
      id={id}
      ref={ref}
      style={{ zIndex: layer + 1 }}
      className={`sheet grain overflow-hidden px-5 py-24 sm:px-10 lg:px-16 lg:py-32 ${TONES[tone]} ${className}`}
    >
      <div
        ref={orbRef}
        aria-hidden="true"
        className="orb pointer-events-none absolute -top-28 -right-24 h-80 w-80 opacity-60 blur-2xl will-change-transform"
      />
      <div className="relative mx-auto w-full max-w-6xl">{children}</div>
    </section>
  );
}
