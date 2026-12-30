"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { useLanguage } from "@/components/LanguageProvider";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import {
  hasSeenPreloader,
  markPreloaderSeen,
  notifyPreloaderDone,
} from "@/utils/preloader";

const WORDMARK = "MathAdapt".split("");

/** First-visit welcome animation: drawn logo, staggered wordmark and curtain exit. */
export function Preloader() {
  const overlayRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const { language } = useLanguage();

  useEffect(() => {
    const overlay = overlayRef.current;
    if (!overlay) return;

    if (reducedMotion || hasSeenPreloader()) {
      markPreloaderSeen();
      overlay.dataset.done = "true";
      notifyPreloaderDone();
      return;
    }

    const ctx = gsap.context(() => {
      gsap.set(overlay, { autoAlpha: 1, pointerEvents: "auto" });

      const timeline = gsap.timeline({
        onComplete: () => {
          markPreloaderSeen();
          overlay.dataset.done = "true";
          notifyPreloaderDone();
        },
      });

      timeline
        .fromTo(
          "[data-logo-ring]",
          { scale: 0.65, opacity: 0, rotate: -70 },
          { scale: 1, opacity: 1, rotate: 0, duration: 0.95, ease: "power3.out" },
          0,
        )
        .fromTo(
          "[data-logo-path]",
          { strokeDashoffset: 180 },
          { strokeDashoffset: 0, duration: 0.95, ease: "power2.inOut" },
          0.1,
        )
        .fromTo(
          "[data-logo-dot]",
          { scale: 0, opacity: 0 },
          { scale: 1, opacity: 1, duration: 0.45, ease: "back.out(2)" },
          0.65,
        )
        .fromTo(
          "[data-logo-letter]",
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.5, stagger: 0.045, ease: "power3.out" },
          0.45,
        )
        .fromTo(
          "[data-logo-tagline]",
          { y: 10, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.45, ease: "power2.out" },
          0.85,
        )
        .fromTo(
          "[data-logo-progress]",
          { scaleX: 0 },
          { scaleX: 1, duration: 1.25, ease: "power2.inOut" },
          0.15,
        )
        .to(
          overlay,
          { yPercent: -100, duration: 0.7, ease: "power3.inOut" },
          "+=0.15",
        );
    }, overlay);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <div
      ref={overlayRef}
      className="preloader grain fixed inset-0 z-[10000] flex flex-col items-center justify-center bg-cream-1"
      role="status"
      aria-live="polite"
      aria-label={language === "fr" ? "Bienvenue sur MathAdapt" : "Welcome to MathAdapt"}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(212,161,90,0.28),transparent_52%)]"
      />

      <div className="relative flex flex-col items-center">
        <div data-logo-ring className="relative flex h-28 w-28 items-center justify-center">
          <svg viewBox="0 0 120 120" className="h-full w-full" fill="none" aria-hidden="true">
            <circle
              cx="60"
              cy="60"
              r="52"
              stroke="#C76A42"
              strokeOpacity="0.35"
              strokeWidth="1"
              strokeDasharray="4 7"
            />
            <ellipse
              cx="60"
              cy="60"
              rx="50"
              ry="22"
              transform="rotate(-26 60 60)"
              stroke="#D4A15A"
              strokeOpacity="0.7"
              strokeWidth="1.2"
            />
            <path
              data-logo-path
              d="M32 82V40l14 20L60 40l14 20 14-20v42"
              stroke="#26211A"
              strokeWidth="3.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray="180"
            />
            <circle data-logo-dot cx="60" cy="28" r="4" fill="#C76A42" />
          </svg>
        </div>

        <div className="mt-6 flex font-display text-4xl tracking-tight text-ink sm:text-5xl">
          {WORDMARK.map((letter, i) => (
            <span
              key={`${letter}-${i}`}
              data-logo-letter
              className={letter === "A" && i === 4 ? "italic text-terracotta" : ""}
            >
              {letter}
            </span>
          ))}
        </div>

        <p
          data-logo-tagline
          className="mt-3 font-mono text-[10px] uppercase tracking-[0.34em] text-ink-soft"
        >
          {language === "fr" ? "Bienvenue" : "Welcome"}
        </p>

        <span className="mt-10 block h-px w-40 overflow-hidden bg-ink/12">
          <span
            data-logo-progress
            className="block h-full w-full origin-left bg-terracotta"
          />
        </span>
      </div>
    </div>
  );
}
