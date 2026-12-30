"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLanguage } from "@/components/LanguageProvider";
import { COPY } from "../constants/copy";

gsap.registerPlugin(ScrollTrigger);

const SECTION_IDS = ["top", "methode", "apercu", "chapitres"];

/** Fixed section index + scroll progress hairline. */
export function ScrollProgressRail() {
  const { language } = useLanguage();
  const labels = COPY[language].rail;
  const railRef = useRef<HTMLDivElement>(null);
  const fillRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const root = railRef.current;
    if (!root) return;

    const setActive = (index: number) => {
      root.querySelectorAll<HTMLElement>("[data-rail-item]").forEach((el, i) => {
        el.dataset.active = String(i === index);
      });
    };

    const triggers = SECTION_IDS.map((id, index) =>
      ScrollTrigger.create({
        trigger: id === "top" ? document.body : `#${id}`,
        start: id === "top" ? "top top" : "top 55%",
        end: id === "top" ? "bottom 55%" : "bottom 55%",
        onEnter: () => setActive(index),
        onEnterBack: () => setActive(index),
      }),
    );

    const progressTrigger = ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate: (self) => {
        if (fillRef.current) {
          fillRef.current.style.transform = `scaleY(${self.progress})`;
        }
      },
    });

    setActive(0);
    return () => {
      triggers.forEach((trigger) => trigger.kill());
      progressTrigger.kill();
    };
  }, []);

  return (
    <div
      ref={railRef}
      aria-hidden="true"
      className="fixed top-1/2 right-5 z-40 hidden -translate-y-1/2 flex-col items-end gap-4 xl:flex"
    >
      {labels.map((label, index) => (
        <div
          key={SECTION_IDS[index]}
          data-rail-item
          data-active={index === 0}
          className="group flex items-center gap-2.5"
        >
          <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-ink-soft opacity-0 transition-all duration-300 group-data-[active=true]:opacity-100">
            {label}
          </span>
          <span className="h-1.5 w-1.5 rounded-full bg-ink/20 transition-all duration-300 group-data-[active=true]:h-2.5 group-data-[active=true]:w-2.5 group-data-[active=true]:bg-terracotta" />
        </div>
      ))}
      <span className="relative mt-2 h-20 w-px bg-ink/15">
        <span
          ref={fillRef}
          className="absolute inset-0 origin-top bg-terracotta"
          style={{ transform: "scaleY(0)" }}
        />
      </span>
    </div>
  );
}
