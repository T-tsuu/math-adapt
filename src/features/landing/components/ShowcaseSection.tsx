"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Check, Sparkles } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { getPointerTilt } from "@/utils/motion";
import { COPY } from "../constants/copy";
import { SectionFrame } from "./SectionFrame";

gsap.registerPlugin(ScrollTrigger);

type TabKey = "exercise" | "analysis" | "tutor";
const TABS: TabKey[] = ["exercise", "analysis", "tutor"];

/** Interactive portal preview paired with floating media cards. */
export function ShowcaseSection() {
  const { language } = useLanguage();
  const t = COPY[language].showcase;
  const reducedMotion = useReducedMotion();

  const [activeTab, setActiveTab] = useState<TabKey>("exercise");
  const rootRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const indicatorRef = useRef<HTMLSpanElement>(null);
  const mediaOneRef = useRef<HTMLDivElement>(null);
  const mediaTwoRef = useRef<HTMLDivElement>(null);
  const windowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reducedMotion || !rootRef.current) return;

    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      gsap.from("[data-showcase-in]", {
        y: 56,
        rotate: 1.2,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: rootRef.current,
          start: "top 76%",
          toggleActions: "play none none reverse",
        },
      });

      // Parallax only on sm+; phones use a tidy static two-card row.
      mm.add("(min-width: 640px)", () => {
        gsap.to(mediaOneRef.current, {
          y: -70,
          ease: "none",
          scrollTrigger: {
            trigger: rootRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });
        gsap.to(mediaTwoRef.current, {
          y: 70,
          ease: "none",
          scrollTrigger: {
            trigger: rootRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });
      });
    }, rootRef);

    return () => {
      mm.revert();
      ctx.revert();
    };
  }, [reducedMotion]);

  useEffect(() => {
    const index = TABS.indexOf(activeTab);
    if (indicatorRef.current) {
      gsap.to(indicatorRef.current, {
        xPercent: index * 100,
        duration: reducedMotion ? 0 : 0.42,
        ease: "power3.out",
      });
    }
    if (panelRef.current && !reducedMotion) {
      gsap.fromTo(
        panelRef.current,
        { opacity: 0, y: 12 },
        { opacity: 1, y: 0, duration: 0.38, ease: "power2.out" },
      );
    }
  }, [activeTab, reducedMotion]);

  const onMediaMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || window.innerWidth < 640 || !mediaOneRef.current) return;
    const rect = mediaOneRef.current.getBoundingClientRect();
    const { rotateX, rotateY } = getPointerTilt(
      event.clientX - rect.left,
      event.clientY - rect.top,
      rect.width,
      rect.height,
      6,
    );
    gsap.to(mediaOneRef.current, {
      rotateX,
      rotateY,
      duration: 0.45,
      ease: "power2.out",
      overwrite: "auto",
    });
  };

  const onMediaLeave = () => {
    if (reducedMotion || !mediaOneRef.current) return;
    gsap.to(mediaOneRef.current, {
      rotateX: 0,
      rotateY: 0,
      duration: 0.6,
      ease: "power3.out",
      overwrite: "auto",
    });
  };

  return (
    <SectionFrame id="apercu" tone="cream-2" layer={2}>
      <div ref={rootRef}>
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div data-showcase-in>
            <p className="font-mono text-[11px] tracking-[0.2em] text-terracotta">
              {t.index}
            </p>
            <h2 className="mt-4 font-display text-[clamp(2.4rem,5vw,4.2rem)] leading-[1.02] tracking-tight text-ink">
              {t.title}
            </h2>
          </div>
          <p
            data-showcase-in
            className="max-w-xs text-[13px] leading-relaxed text-ink-soft"
          >
            {t.caption}
          </p>
        </div>

        <div className="mt-14 grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]">
          {/* Floating interactive browser mockup */}
          <div data-showcase-in className="iso-stage">
            <div
              ref={windowRef}
              className="glass floating-shadow rounded-[28px] p-3 sm:p-4"
            >
              <div className="flex items-center justify-between rounded-t-2xl border-b border-ink/8 px-3 pb-3">
                <div className="flex gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-terracotta/70" />
                  <span className="h-2.5 w-2.5 rounded-full bg-gold/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-sage/70" />
                </div>
                <span className="font-mono text-[10px] tracking-[0.12em] text-ink-soft">
                  mathadapt · analyse 1
                </span>
              </div>

              <div className="relative mt-3 grid grid-cols-3 rounded-2xl bg-ink/5 p-1">
                <span
                  ref={indicatorRef}
                  aria-hidden="true"
                  className="absolute bottom-1 left-1 top-1 w-[calc((100%-8px)/3)] rounded-xl bg-cream-0 shadow-sm"
                />
                {TABS.map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setActiveTab(tab)}
                    aria-pressed={activeTab === tab}
                    data-cursor={language === "fr" ? "Voir" : "View"}
                    className={`relative z-10 rounded-xl py-2.5 text-[12px] font-semibold transition-colors duration-300 ${
                      activeTab === tab ? "text-ink" : "text-ink-soft hover:text-ink"
                    }`}
                  >
                    {t.tabs[tab]}
                  </button>
                ))}
              </div>

              <div
                ref={panelRef}
                className="min-h-[230px] rounded-2xl bg-cream-0/80 p-5 sm:p-7"
              >
                {activeTab === "exercise" && (
                  <div>
                    <p className="font-display text-2xl leading-snug text-ink sm:text-3xl">
                      {t.exercisePrompt}
                    </p>
                    <div className="mt-6 flex items-center justify-between rounded-xl border border-ink/12 bg-cream-1/70 px-4 py-3.5">
                      <span className="text-[13px] text-ink-soft">
                        {t.exerciseAnswer}
                      </span>
                      <span className="rounded-full bg-ink px-4 py-2 text-[11px] font-semibold text-cream-0">
                        {language === "fr" ? "Valider" : "Check"}
                      </span>
                    </div>
                    <div className="mt-5 flex gap-1.5">
                      <span className="h-1.5 w-8 rounded-full bg-terracotta" />
                      <span className="h-1.5 w-8 rounded-full bg-ink/12" />
                      <span className="h-1.5 w-8 rounded-full bg-ink/12" />
                    </div>
                  </div>
                )}

                {activeTab === "analysis" && (
                  <div>
                    <div className="inline-flex items-center gap-2 rounded-full bg-terracotta/12 px-3 py-1 font-mono text-[10px] tracking-wider text-terracotta-deep">
                      <span className="h-1.5 w-1.5 rounded-full bg-terracotta" />
                      {t.analysisTitle}
                    </div>
                    <p className="mt-4 max-w-md font-display text-[22px] leading-snug text-ink">
                      {t.analysisText}
                    </p>
                    <div className="mt-5 flex items-center gap-3 rounded-xl bg-sage/10 px-4 py-3 text-[12px] text-sage">
                      <Check className="h-4 w-4 shrink-0" />
                      <span>
                        {language === "fr"
                          ? "Limite vérifiée : 3"
                          : "Limit verified: 3"}
                      </span>
                    </div>
                  </div>
                )}

                {activeTab === "tutor" && (
                  <div className="space-y-3">
                    <div className="ml-auto max-w-[85%] rounded-2xl rounded-br-sm bg-ink px-4 py-3 text-[13px] text-cream-0">
                      {t.tutorQuestion}
                    </div>
                    <div className="flex items-start gap-3">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-terracotta/15 text-terracotta">
                        <Sparkles className="h-4 w-4" />
                      </span>
                      <div className="max-w-[85%] rounded-2xl rounded-bl-sm border border-ink/10 bg-cream-1 px-4 py-3 text-[13px] leading-relaxed text-ink">
                        {t.tutorAnswer}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Floating media showcase */}
          <div className="iso-stage relative min-h-[420px] max-sm:flex max-sm:min-h-0 max-sm:items-start max-sm:gap-3">
            <div
              ref={mediaOneRef}
              onPointerMove={onMediaMove}
              onPointerLeave={onMediaLeave}
              data-cursor={t.cursor}
              className="absolute top-0 right-0 w-[78%] will-change-transform max-sm:static max-sm:w-1/2"
            >
              <div className="glass iso-tilt floating-shadow rounded-[26px] p-3 max-sm:transform-none">
                <Image
                  src="/media/curve.svg"
                  alt={
                    language === "fr"
                      ? "Courbe de fonction et aire sous la courbe"
                      : "Function curve and area under the curve"
                  }
                  width={640}
                  height={440}
                  className="h-auto w-full rounded-[18px]"
                />
              </div>
            </div>

            <div
              ref={mediaTwoRef}
              data-showcase-in
              className="glass floating-shadow absolute bottom-0 left-0 w-[52%] rounded-[22px] p-2.5 will-change-transform max-sm:static max-sm:w-1/2"
            >
              <Image
                src="/media/formulas.svg"
                alt={
                  language === "fr"
                    ? "Fiche de formules d'Analyse 1"
                    : "Analyse 1 formula sheet"
                }
                width={420}
                height={500}
                className="h-auto w-full rounded-[14px]"
              />
            </div>
          </div>
        </div>

        <div data-showcase-in className="mt-12 flex justify-center">
          <Link
            href="/dashboard"
            transitionTypes={["nav-forward"]}
            data-cursor={t.cursor}
            className="group inline-flex items-center gap-2 rounded-full border border-ink/15 bg-cream-0/70 px-6 py-3 text-[12px] font-semibold text-ink backdrop-blur-md hover:border-terracotta hover:text-terracotta-deep"
          >
            {language === "fr" ? "Tester le portail" : "Try the portal"}
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
      </div>
    </SectionFrame>
  );
}
