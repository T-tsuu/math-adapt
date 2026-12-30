"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLanguage } from "@/components/LanguageProvider";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { COPY } from "../constants/copy";
import { SectionFrame } from "./SectionFrame";

gsap.registerPlugin(ScrollTrigger);

/** Four-step learning loop, staggered like dominoes with isometric depth. */
export function LoopSection() {
  const { language } = useLanguage();
  const t = COPY[language].loop;
  const reducedMotion = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reducedMotion || !ref.current) return;

    const ctx = gsap.context(() => {
      gsap.from("[data-loop-card]", {
        y: 64,
        rotate: -2,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ref.current,
          start: "top 76%",
          toggleActions: "play none none reverse",
        },
      });
    }, ref);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <SectionFrame id="methode" tone="cream-0" layer={1}>
      <div ref={ref}>
        <p className="font-mono text-[11px] tracking-[0.2em] text-terracotta">
          {t.index}
        </p>
        <h2 className="mt-4 max-w-2xl font-display text-[clamp(2.4rem,5vw,4.2rem)] leading-[1.02] tracking-tight text-ink">
          {t.title}
        </h2>

        <div className="iso-stage mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {t.steps.map((step, i) => (
            <div
              key={step.number}
              data-loop-card
              className={`will-change-transform ${i % 2 === 1 ? "lg:translate-y-6" : ""}`}
            >
              <article
                data-cursor={language === "fr" ? "Étape" : "Step"}
                className="glass iso-tilt group relative flex min-h-[210px] flex-col justify-between rounded-[26px] p-6"
              >
                <div className="flex items-start justify-between">
                  <span className="font-mono text-[11px] tracking-[0.14em] text-terracotta">
                    {step.number}
                  </span>
                  <span className="h-2 w-2 rounded-full bg-ink/15 transition-all duration-300 group-hover:scale-150 group-hover:bg-terracotta" />
                </div>
                <div>
                  <h3 className="font-display text-[28px] leading-none text-ink">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-[13px] leading-relaxed text-ink-soft">
                    {step.text}
                  </p>
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>
    </SectionFrame>
  );
}
