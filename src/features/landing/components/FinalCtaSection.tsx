"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { COPY } from "../constants/copy";
import { SectionFrame } from "./SectionFrame";

gsap.registerPlugin(ScrollTrigger);

/** Closing call to action with a magnetic pill button. */
export function FinalCtaSection() {
  const { language } = useLanguage();
  const t = COPY[language].final;
  const reducedMotion = useReducedMotion();
  const buttonRef = useRef<HTMLAnchorElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reducedMotion || !rootRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from("[data-final-in]", {
        y: 46,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: rootRef.current,
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      });
    }, rootRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const onButtonMove = (event: React.PointerEvent<HTMLAnchorElement>) => {
    if (reducedMotion || !buttonRef.current) return;
    const rect = buttonRef.current.getBoundingClientRect();
    const dx = (event.clientX - (rect.left + rect.width / 2)) * 0.16;
    const dy = (event.clientY - (rect.top + rect.height / 2)) * 0.22;
    gsap.to(buttonRef.current, {
      x: dx,
      y: dy,
      duration: 0.45,
      ease: "power2.out",
    });
  };

  const onButtonLeave = () => {
    if (reducedMotion || !buttonRef.current) return;
    gsap.to(buttonRef.current, {
      x: 0,
      y: 0,
      duration: 0.65,
      ease: "elastic.out(1, 0.5)",
    });
  };

  return (
    <SectionFrame tone="ink" layer={4} className="pb-12">
      <div ref={rootRef} className="relative py-10 text-center">
        <Image
          src="/media/orbit.svg"
          alt=""
          width={600}
          height={600}
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 h-[560px] w-[560px] -translate-x-1/2 -translate-y-1/2 opacity-35"
        />
        <p
          data-final-in
          className="relative font-mono text-[11px] tracking-[0.22em] text-gold"
        >
          {t.eyebrow}
        </p>
        <h2
          data-final-in
          className="relative mt-5 font-display text-[clamp(3rem,7vw,6rem)] leading-[0.98] tracking-tight text-cream-0"
        >
          <span className="italic text-terracotta">{t.title}</span>
        </h2>

        <div data-final-in className="relative mt-10 flex justify-center">
          <Link
            ref={buttonRef}
            href="/dashboard"
            transitionTypes={["nav-forward"]}
            onPointerMove={onButtonMove}
            onPointerLeave={onButtonLeave}
            data-cursor={t.cta}
            className="group inline-flex items-center gap-3 rounded-full bg-cream-0 px-8 py-4 text-[14px] font-semibold text-ink shadow-[0_22px_50px_rgba(0,0,0,0.3)] hover:bg-terracotta hover:text-cream-0 will-change-transform"
          >
            {t.cta}
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        <div
          data-final-in
          className="relative mt-20 flex flex-col items-center justify-between gap-3 border-t border-cream-0/12 pt-6 font-mono text-[10px] tracking-[0.16em] text-cream-0/45 sm:flex-row"
        >
          <span>MATHADAPT · UBMA ANNABA</span>
          <span>{t.note}</span>
        </div>
      </div>
    </SectionFrame>
  );
}
