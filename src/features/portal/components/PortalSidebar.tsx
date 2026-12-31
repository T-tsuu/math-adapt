"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowLeft,
  BookOpen,
  LayoutDashboard,
  Menu,
  Sparkles,
  X,
} from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import { cn } from "@/utils/cn";
import { CHAPTERS } from "../constants/exercises";
import { useProgress } from "../hooks/useProgress";
import { chapterMastery, overallMastery } from "../lib/progress";

const LABELS = {
  fr: {
    portal: "PORTAIL",
    dashboard: "Tableau de bord",
    exercises: "Exercices",
    tutor: "Tuteur IA",
    chapters: "Chapitres",
    back: "Retour au site",
    mastery: "Maîtrise",
  },
  en: {
    portal: "PORTAL",
    dashboard: "Dashboard",
    exercises: "Exercises",
    tutor: "AI Tutor",
    chapters: "Chapters",
    back: "Back to site",
    mastery: "Mastery",
  },
};

/** Portal-only navigation: independent of the landing page's top header. */
export function PortalSidebar() {
  const pathname = usePathname();
  const { language, setLanguage } = useLanguage();
  const { progress } = useProgress();
  const [mobileOpen, setMobileOpen] = useState(false);
  const t = LABELS[language];

  // The portal layout persists across navigations: always close the drawer on route change.
  useEffect(() => {
    const timer = window.setTimeout(() => setMobileOpen(false), 0);
    return () => window.clearTimeout(timer);
  }, [pathname]);

  const closeDrawer = () => setMobileOpen(false);

  const primaryLinks = [
    { href: "/dashboard", label: t.dashboard, icon: LayoutDashboard },
    { href: "/dashboard/exercises", label: t.exercises, icon: BookOpen },
    { href: "/dashboard/tutor", label: t.tutor, icon: Sparkles },
  ];

  const isActive = (href: string) =>
    href === "/dashboard"
      ? pathname === "/dashboard"
      : pathname.startsWith(href);

  const renderNav = (showClose: boolean) => (
    <div className="glass-opaque flex h-full flex-col rounded-[26px] p-4">
      <div className="flex items-center justify-between px-2 py-2">
        <Link
          href="/"
          transitionTypes={["nav-back"]}
          onClick={closeDrawer}
          className="flex items-center gap-2.5"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-ink text-cream-0">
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
        {showClose && (
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            className="rounded-full p-2 text-ink-soft hover:bg-ink/5"
            aria-label="Fermer le menu"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      <p className="mt-2 px-3 font-mono text-[9px] tracking-[0.24em] text-ink-soft/70">
        {t.portal}
      </p>

      <nav className="mt-4 space-y-1" aria-label={t.portal}>
        {primaryLinks.map(({ href, label, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            transitionTypes={["nav-forward"]}
            onClick={closeDrawer}
            data-active={isActive(href)}
            className={cn(
              "flex items-center gap-3 rounded-2xl px-3.5 py-3 text-[13px] font-semibold transition-all duration-300",
              isActive(href)
                ? "bg-ink text-cream-0 shadow-sm"
                : "text-ink-soft hover:bg-ink/5 hover:text-ink",
            )}
          >
            <Icon className="h-4 w-4" />
            {label}
          </Link>
        ))}
      </nav>

      <p className="mt-7 px-3 font-mono text-[9px] uppercase tracking-[0.24em] text-ink-soft/70">
        {t.chapters}
      </p>
      <nav className="mt-2 space-y-0.5" aria-label={t.chapters}>
        {CHAPTERS.map((chapter) => {
          const href = `/dashboard/chapitres/${chapter.slug}`;
          const mastery = chapterMastery(progress, chapter.slug);
          return (
            <Link
              key={chapter.slug}
              href={href}
              transitionTypes={["nav-forward"]}
              data-active={isActive(href)}
              className={cn(
                "group flex items-center justify-between rounded-xl px-3 py-2 text-[12px] transition-all duration-300",
                isActive(href)
                  ? "bg-terracotta/12 font-semibold text-terracotta-deep"
                  : "text-ink-soft hover:bg-ink/5 hover:text-ink",
              )}
            >
              <span className="flex items-center gap-2.5 truncate">
                <span className="font-mono text-[10px] text-terracotta">
                  {chapter.number}
                </span>
                <span className="truncate">{chapter.name[language]}</span>
              </span>
              <span className="ml-2 font-mono text-[9px] text-ink-soft/70">
                {mastery}%
              </span>
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto pt-5">
        <div className="rounded-2xl bg-cream-0/80 p-3.5">
          <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-ink-soft">
            <span>{t.mastery}</span>
            <span className="font-semibold text-ink">{overallMastery(progress)}%</span>
          </div>
          <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-ink/10">
            <div
              className="h-full rounded-full bg-terracotta transition-[width] duration-500"
              style={{ width: `${overallMastery(progress)}%` }}
            />
          </div>
        </div>

        <div className="mt-3 flex items-center justify-between gap-2">
          <div className="flex rounded-full border border-ink/10 bg-cream-0/70 p-0.5 text-[10px] font-semibold">
            {(["fr", "en"] as const).map((lang) => (
              <button
                key={lang}
                type="button"
                onClick={() => setLanguage(lang)}
                aria-pressed={language === lang}
                className={cn(
                  "rounded-full px-2.5 py-1 uppercase transition-all duration-300",
                  language === lang ? "bg-ink text-cream-0" : "text-ink-soft",
                )}
              >
                {lang}
              </button>
            ))}
          </div>
          <Link
            href="/"
            transitionTypes={["nav-back"]}
            onClick={closeDrawer}
            className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-2 text-[11px] font-semibold text-ink-soft hover:text-ink"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            {t.back}
          </Link>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile top bar */}
      <div className="fixed top-3 left-3 right-3 z-40 flex items-center justify-between rounded-2xl glass-opaque px-3.5 py-2 lg:hidden">
        <Link
          href="/"
          transitionTypes={["nav-back"]}
          onClick={closeDrawer}
          className="flex items-center gap-2"
          aria-label="MathAdapt — accueil"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-ink text-cream-0">
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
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
          <span className="font-display text-lg text-ink">
            Math<span className="italic text-terracotta">Adapt</span>
          </span>
        </Link>
        <button
          type="button"
          onClick={() => setMobileOpen(true)}
          aria-expanded={mobileOpen}
          aria-label="Ouvrir le menu"
          className="rounded-full p-1.5 text-ink"
        >
          <Menu className="h-5 w-5" />
        </button>
      </div>

      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 bg-ink/30 backdrop-blur-sm lg:hidden"
          onClick={() => setMobileOpen(false)}
        >
          <div
            className="h-full w-[290px] p-3"
            onClick={(event) => event.stopPropagation()}
          >
            {renderNav(true)}
          </div>
        </div>
      )}

      {/* Desktop sidebar */}
      <aside className="fixed top-4 bottom-4 left-4 z-30 hidden w-[264px] lg:block">
        {renderNav(false)}
      </aside>
    </>
  );
}
