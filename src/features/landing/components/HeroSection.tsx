"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown, ArrowUpRight, Check, Sparkles } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { getPointerTilt } from "@/utils/motion";
import { onPreloaderDone } from "@/utils/preloader";
import { COPY, SHOW_HERO_EYEBROW } from "../constants/copy";

gsap.registerPlugin(ScrollTrigger);

/** Weightless hero with parallax layers and a 3D-interactive exercise card. */
export function HeroSection() {
  const { language } = useLanguage();
  const t = COPY[language].hero;
  const reducedMotion = useReducedMotion();

  const rootRef = useRef<HTMLElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const orbitRef = useRef<HTMLDivElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);
  const chipRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reducedMotion || !rootRef.current) return;

    let unsubscribe: (() => void) | undefined;
    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      // Entrance starts after the first-visit preloader lifts the curtain.
      unsubscribe = onPreloaderDone(() => {
        gsap.from("[data-hero-in]", {
          y: 44,
          rotate: -1.4,
          opacity: 0,
          duration: 1,
          stagger: 0.1,
          ease: "power3.out",
        });

        gsap.from(cardRef.current, {
          y: 80,
          rotateX: 18,
          rotateY: -22,
          opacity: 0,
          duration: 1.2,
          delay: 0.28,
          ease: "power3.out",
          clearProps: "opacity",
        });
      });

      // Floating idle motion (transform only, GPU friendly).
      gsap.to(cardRef.current, {
        y: -14,
        duration: 3.4,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
      gsap.to(badgeRef.current, {
        y: -10,
        x: 6,
        duration: 2.8,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
      gsap.to(chipRef.current, {
        y: 10,
        x: -5,
        duration: 3.1,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      // Scroll parallax on tablet/desktop only; on phones the orbit stays tucked away.
      mm.add("(min-width: 640px)", () => {
        gsap.to(orbitRef.current, {
          y: 180,
          rotate: 16,
          ease: "none",
          scrollTrigger: {
            trigger: rootRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      });
      gsap.to(copyRef.current, {
        y: -70,
        opacity: 0.25,
        ease: "none",
        scrollTrigger: {
          trigger: rootRef.current,
          start: "top top",
          end: "bottom 35%",
          scrub: true,
        },
      });
    }, rootRef);

    return () => {
      unsubscribe?.();
      mm.revert();
      ctx.revert();
    };
  }, [reducedMotion]);

  const onCardPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const { rotateX, rotateY } = getPointerTilt(
      event.clientX - rect.left,
      event.clientY - rect.top,
      rect.width,
      rect.height,
      9,
    );
    gsap.to(cardRef.current, {
      rotateX,
      rotateY,
      duration: 0.5,
      ease: "power2.out",
      overwrite: "auto",
    });
  };

  const onCardPointerLeave = () => {
    if (reducedMotion || !cardRef.current) return;
    gsap.to(cardRef.current, {
      rotateX: 0,
      rotateY: 0,
      duration: 0.7,
      ease: "power3.out",
      overwrite: "auto",
    });
  };

  return (
    <section
      ref={rootRef}
      className="grain relative flex min-h-[100svh] items-center overflow-hidden bg-cream-1 pt-28 pb-20"
    >
      {/* Warm radial light + parallax media */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_72%_36%,rgba(212,161,90,0.26),transparent_46%),radial-gradient(circle_at_12%_78%,rgba(199,106,66,0.12),transparent_42%)]"
      />
      <div
        ref={orbitRef}
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-[-12%] h-[760px] w-[760px] opacity-80 will-change-transform max-sm:top-auto max-sm:-bottom-20 max-sm:-right-40 max-sm:h-[420px] max-sm:w-[420px] max-sm:opacity-30"
      >
        <Image
          src="/media/orbit.svg"
          alt=""
          width={600}
          height={600}
          priority
          className="h-full w-full object-contain"
        />
      </div>
      {/* Phone-only cream scrim keeps headline crisp even where the orbit overlaps. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-cream-1/70 backdrop-blur-[2px] sm:hidden"
      />
      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-14 px-5 sm:px-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8">
        <div ref={copyRef} className="will-change-transform">
          {SHOW_HERO_EYEBROW && (
            <div
              data-hero-in
              className="mb-7 inline-flex items-center gap-2 rounded-full border border-ink/10 bg-cream-0/70 px-4 py-1.5 font-mono text-[10px] tracking-[0.2em] text-ink-soft backdrop-blur-md"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-terracotta" />
              {t.eyebrow}
            </div>
          )}

          <h1 className="font-display text-[clamp(3.4rem,7.4vw,6.6rem)] leading-[0.94] tracking-[-0.03em] text-ink">
            <span data-hero-in className="block">
              {t.titleTop}
            </span>
            <span data-hero-in className="block italic text-terracotta">
              {t.titleAccent}
            </span>
          </h1>

          <p
            data-hero-in
            className="mt-7 max-w-md text-[15px] leading-relaxed text-ink-soft sm:text-base"
          >
            {t.subtitle}
          </p>

          <div data-hero-in className="mt-9 flex flex-wrap items-center gap-3">
            <Link
              href="/dashboard"
              transitionTypes={["nav-forward"]}
              data-cursor={t.primaryCta}
              className="group inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 text-[13px] font-semibold text-cream-0 shadow-[0_14px_32px_rgba(38,33,26,0.18)] hover:bg-terracotta-deep hover:shadow-[0_18px_40px_rgba(199,106,66,0.28)]"
            >
              {t.primaryCta}
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
            <a
              href="#methode"
              data-cursor={language === "fr" ? "Voir" : "View"}
              className="inline-flex items-center gap-2 rounded-full border border-ink/15 bg-cream-0/60 px-5 py-3.5 text-[13px] font-semibold text-ink backdrop-blur-md hover:border-ink/40 hover:bg-cream-0"
            >
              {t.secondaryCta}
              <ArrowDown className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        {/* Floating 3D exercise card composition */}
        <div className="iso-stage relative mx-auto flex min-h-[440px] w-full max-w-[520px] items-center justify-center">
          <div
            ref={cardRef}
            onPointerMove={onCardPointerMove}
            onPointerLeave={onCardPointerLeave}
            data-cursor={language === "fr" ? "Résoudre" : "Solve"}
            className="glass-solid iso-tilt floating-shadow relative w-[min(100%,420px)] rounded-[30px] p-6 sm:p-8 will-change-transform"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] tracking-[0.18em] text-ink-soft">
                {t.cardLabel}
              </span>
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-terracotta/12 text-terracotta">
                <Sparkles className="h-4 w-4" />
              </span>
            </div>

            <div className="mt-7 rounded-2xl border border-ink/12 bg-cream-0 px-5 py-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.9)]">
              <p className="font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
                {t.cardPrompt}
              </p>
            </div>

            <div className="mt-5 flex items-center justify-between rounded-2xl border border-sage/25 bg-sage/12 px-5 py-3.5">
              <span className="font-mono text-sm font-semibold text-ink">{t.cardAnswer}</span>
              <span className="inline-flex items-center gap-1 rounded-full bg-sage px-2.5 py-1 text-[11px] font-semibold text-cream-0">
                <Check className="h-3 w-3" />
                {t.cardFeedback}
              </span>
            </div>

            <div className="mt-5 flex items-start gap-2.5 rounded-2xl bg-ink/8 px-4 py-3 text-[12px] leading-relaxed text-ink">
              <span className="mt-0.5 h-1.5 w-1.5 shrink-0 rounded-full bg-terracotta" />
              {t.cardHint}
            </div>
          </div>

          {/* Satellite floating cards for spatial depth */}
          <div
            ref={badgeRef}
            aria-hidden="true"
            className="glass-solid absolute -top-2 -right-1 hidden rounded-2xl px-4 py-3 sm:block will-change-transform"
          >
            <p className="font-mono text-[9px] tracking-[0.16em] text-ink-soft">PROGRESSION</p>
            <p className="font-display text-2xl text-ink">72%</p>
          </div>

          <div
            ref={chipRef}
            aria-hidden="true"
            className="glass-solid absolute -bottom-1 -left-3 hidden rounded-2xl p-3 sm:block will-change-transform"
          >
            <Image
              src="/media/curve.svg"
              alt=""
              width={130}
              height={90}
              className="h-[86px] w-[130px] rounded-xl object-cover"
            />
          </div>
        </div>
      </div>

      <a
        href="#methode"
        aria-label="Défiler vers la méthode"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 items-center gap-2 font-mono text-[10px] tracking-[0.2em] text-ink-soft hover:text-ink md:flex"
      >
        <span className="h-8 w-px bg-ink/25" />
        SCROLL
      </a>
    </section>
  );
}
