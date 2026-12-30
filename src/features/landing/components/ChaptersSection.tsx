"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLanguage } from "@/components/LanguageProvider";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { COPY } from "../constants/copy";
import { SectionFrame } from "./SectionFrame";

gsap.registerPlugin(ScrollTrigger);

/** Six Analyse 1 chapters as floating, interactive cards. */
export function ChaptersSection() {
  const { language } = useLanguage();
  const t = COPY[language].chapters;
  const reducedMotion = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reducedMotion || !ref.current) return;

    const ctx = gsap.context(() => {
      gsap.from("[data-chapter-card]", {
        y: 52,
        rotate: -1.6,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ref.current,
          start: "top 78%",
          toggleActions: "play none none reverse",
        },
      });
    }, ref);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <SectionFrame id="chapitres" tone="cream-0" layer={3}>
      <div ref={ref}>
        <p className="font-mono text-[11px] tracking-[0.2em] text-terracotta">
          {t.index}
        </p>
        <h2 className="mt-4 max-w-2xl font-display text-[clamp(2.4rem,5vw,4.2rem)] leading-[1.02] tracking-tight text-ink">
          {t.title}
        </h2>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {t.items.map((item) => (
            <div key={item.number} data-chapter-card className="will-change-transform">
              <article
                data-cursor={language === "fr" ? "Chapitre" : "Chapter"}
                className="glass group relative flex items-center justify-between rounded-[22px] px-6 py-6 hover:-translate-y-1.5 hover:border-terracotta/35"
              >
                <div className="flex items-center gap-4">
                  <span className="font-mono text-[11px] tracking-wider text-terracotta transition-transform duration-300 group-hover:scale-125">
                    {item.number}
                  </span>
                  <h3 className="font-display text-[23px] leading-tight text-ink">
                    {item.name}
                  </h3>
                </div>
                <span className="rounded-full border border-ink/10 bg-cream-0/70 px-3 py-1 font-mono text-[9px] uppercase tracking-[0.12em] text-ink-soft transition-colors duration-300 group-hover:border-terracotta/30 group-hover:text-terracotta-deep">
                  {item.tag}
                </span>
              </article>
            </div>
          ))}
        </div>
      </div>
    </SectionFrame>
  );
}
