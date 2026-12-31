"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";

const LABELS = {
  fr: {
    method: "Méthode",
    preview: "Aperçu",
    chapters: "Chapitres",
    cta: "Ouvrir le portail",
    cursor: "Entrer",
  },
  en: {
    method: "Method",
    preview: "Preview",
    chapters: "Chapters",
    cta: "Open portal",
    cursor: "Enter",
  },
};

/** Anchored glass header that stays fixed during route view transitions. */
export function SiteHeader() {
  const { language, setLanguage } = useLanguage();
  const t = LABELS[language];
  const viewLabel = language === "fr" ? "Voir" : "View";

  return (
    <header
      style={{ viewTransitionName: "site-header" }}
      className="fixed top-4 left-0 right-0 z-50 mx-auto w-[min(1180px,calc(100%-32px))]"
    >
      <div className="glass flex items-center justify-between rounded-full px-4 py-2.5 sm:px-5">
        <Link
          href="/"
          transitionTypes={["nav-back"]}
          className="group flex items-center gap-2.5"
          data-cursor="Accueil"
          aria-label="MathAdapt — accueil"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-ink text-cream-0 transition-transform duration-300 group-hover:rotate-12">
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
              <path
                d="M4 17.5V7l4 5.5L12 7l4 5.5L20 7v10.5"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="12" cy="4.2" r="1.4" fill="var(--terracotta)" />
            </svg>
          </span>
          <span className="font-display text-xl tracking-tight text-ink">
            Math<span className="italic text-terracotta">Adapt</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-7 text-[13px] font-medium text-ink-soft md:flex">
          <Link href="/#methode" className="hover:text-ink" data-cursor={viewLabel}>
            {t.method}
          </Link>
          <Link href="/#apercu" className="hover:text-ink" data-cursor={viewLabel}>
            {t.preview}
          </Link>
          <Link href="/#chapitres" className="hover:text-ink" data-cursor={viewLabel}>
            {t.chapters}
          </Link>
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <div
            className="flex items-center rounded-full border border-ink/10 bg-cream-0/70 p-0.5 text-[11px] font-semibold tracking-wider"
            role="group"
            aria-label="Langue / Language"
          >
            {(["fr", "en"] as const).map((lang) => (
              <button
                key={lang}
                type="button"
                onClick={() => setLanguage(lang)}
                aria-pressed={language === lang}
                className={`rounded-full px-2.5 py-1 uppercase transition-all duration-300 ${
                  language === lang
                    ? "bg-ink text-cream-0 shadow-sm"
                    : "text-ink-soft hover:text-ink"
                }`}
              >
                {lang}
              </button>
            ))}
          </div>

          <Link
            href="/dashboard"
            transitionTypes={["nav-forward"]}
            data-cursor={t.cursor}
            aria-label={t.cta}
            className="group inline-flex items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-[12px] font-semibold text-cream-0 shadow-sm hover:bg-terracotta-deep max-sm:h-9 max-sm:w-9 max-sm:justify-center max-sm:p-0 sm:px-5 sm:py-2.5"
          >
            <span className="max-sm:hidden">{t.cta}</span>
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
      </div>
    </header>
  );
}
