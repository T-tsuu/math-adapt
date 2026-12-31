"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, BookOpen, Sparkles } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import { MathText } from "@/components/MathText";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card, CardContent } from "@/components/ui/Card";
import { Progress } from "@/components/ui/Progress";
import { CHAPTERS, EXERCISES, EXERCISE_BY_ID } from "../constants/exercises";
import { useProgress } from "../hooks/useProgress";
import {
  chapterMastery,
  errorBreakdown,
  overallMastery,
  reviewQueue,
} from "../lib/progress";
import { PortalPage } from "./PortalPage";

const LABELS = {
  fr: {
    eyebrow: "ANALYSE 1 · PORTAL",
    title: "Votre progression",
    continue: "Continuer",
    solved: "Résolus",
    mastery: "Maîtrise",
    review: "À réviser",
    chapters: "Chapitres",
    errors: "Erreurs récurrentes",
    recent: "Dernières tentatives",
    noAttempts: "Aucune tentative pour l'instant. Lancez un exercice !",
    tutor: "Parler au tuteur",
    allExercises: "Voir les exercices",
  },
  en: {
    eyebrow: "ANALYSE 1 · PORTAL",
    title: "Your progress",
    continue: "Continue",
    solved: "Solved",
    mastery: "Mastery",
    review: "To review",
    chapters: "Chapters",
    errors: "Recurring errors",
    recent: "Recent attempts",
    noAttempts: "No attempts yet. Start an exercise!",
    tutor: "Ask the tutor",
    allExercises: "Browse exercises",
  },
};

export function DashboardOverview() {
  const { language } = useLanguage();
  const { progress } = useProgress();
  const [now, setNow] = useState(0);
  const t = LABELS[language];

  useEffect(() => {
    const timer = window.setTimeout(() => setNow(Date.now()), 0);
    return () => window.clearTimeout(timer);
  }, []);

  const solvedCount = EXERCISES.filter(
    (exercise) => progress.exercises[exercise.id]?.solved,
  ).length;
  const mastery = overallMastery(progress);
  const queue = reviewQueue(progress, now);
  const errors = errorBreakdown(progress);
  const topErrors = Object.entries(errors)
    .filter(([, count]) => count > 0)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 4);
  const recommendedId =
    queue[0] ?? EXERCISES.find((exercise) => !progress.exercises[exercise.id]?.solved)?.id ?? EXERCISES[0].id;
  const recommended = EXERCISE_BY_ID[recommendedId];
  const recent = [...progress.attempts].reverse().slice(0, 5);

  return (
    <PortalPage>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-mono text-[10px] tracking-[0.22em] text-terracotta">
            {t.eyebrow}
          </p>
          <h1 className="mt-3 font-display text-[clamp(2.4rem,4.5vw,3.8rem)] leading-none text-ink">
            {t.title}
          </h1>
        </div>
        <div className="flex gap-2">
          <Button asChild variant="outline" size="sm">
            <Link href="/dashboard/exercises" transitionTypes={["nav-forward"]}>
              {t.allExercises}
            </Link>
          </Button>
          <Button asChild size="sm">
            <Link href="/dashboard/tutor" transitionTypes={["nav-forward"]}>
              <Sparkles className="h-3.5 w-3.5" />
              {t.tutor}
            </Link>
          </Button>
        </div>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        <Card className="p-6">
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink-soft">
            {t.solved}
          </p>
          <p className="mt-3 font-display text-5xl text-ink">
            {solvedCount}
            <span className="text-2xl text-ink-soft/50"> / {EXERCISES.length}</span>
          </p>
        </Card>
        <Card className="p-6">
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink-soft">
            {t.mastery}
          </p>
          <p className="mt-3 font-display text-5xl text-terracotta">{mastery}%</p>
          <Progress value={mastery} className="mt-4" />
        </Card>
        <Card className="p-6">
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink-soft">
            {t.review}
          </p>
          <p className="mt-3 font-display text-5xl text-ink">{queue.length}</p>
        </Card>
      </div>

      <Card className="mt-6 overflow-hidden border-terracotta/25 p-6 sm:p-8">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <Badge variant="accent">{t.continue}</Badge>
            <p className="mt-4 font-display text-2xl text-ink sm:hidden">
              {recommended.topic[language]}
            </p>
            <MathText
              text={recommended.prompt[language]}
              className="mt-4 hidden font-display text-2xl text-ink sm:block sm:text-3xl"
            />
            <p className="mt-2 font-mono text-[10px] tracking-wider text-ink-soft">
              {CHAPTERS.find((c) => c.slug === recommended.chapter)?.name[language]} ·{" "}
              {recommended.topic[language]}
            </p>
          </div>
          <Button asChild size="lg" className="shrink-0">
            <Link
              href={`/dashboard/exercises/${recommended.id}`}
              transitionTypes={["nav-forward"]}
            >
              <BookOpen className="h-4 w-4" />
              {t.continue}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </Card>

      <div className="mt-8 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <h2 className="font-mono text-[10px] uppercase tracking-[0.22em] text-ink-soft">
            {t.chapters}
          </h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {CHAPTERS.map((chapter) => {
              const value = chapterMastery(progress, chapter.slug);
              return (
                <Link
                  key={chapter.slug}
                  href={`/dashboard/chapitres/${chapter.slug}`}
                  transitionTypes={["nav-forward"]}
                  className="glass group rounded-2xl p-4 transition-transform duration-300 hover:-translate-y-1"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] text-terracotta">
                      {chapter.number}
                    </span>
                    <span className="font-mono text-[10px] text-ink-soft">{value}%</span>
                  </div>
                  <p className="mt-2 text-[13px] font-semibold text-ink">
                    {chapter.name[language]}
                  </p>
                  <Progress value={value} className="mt-3" />
                </Link>
              );
            })}
          </div>
        </div>

        <div className="space-y-6">
          <Card>
            <CardContent className="p-5">
              <h2 className="font-mono text-[10px] uppercase tracking-[0.22em] text-ink-soft">
                {t.errors}
              </h2>
              {topErrors.length === 0 ? (
                <p className="mt-4 text-[13px] text-ink-soft">{t.noAttempts}</p>
              ) : (
                <div className="mt-4 space-y-3">
                  {topErrors.map(([category, count]) => (
                    <div key={category} className="flex items-center justify-between">
                      <Badge variant="accent">{category}</Badge>
                      <span className="font-mono text-xs text-ink">×{count}</span>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-5">
              <h2 className="font-mono text-[10px] uppercase tracking-[0.22em] text-ink-soft">
                {t.recent}
              </h2>
              {recent.length === 0 ? (
                <p className="mt-4 text-[13px] text-ink-soft">{t.noAttempts}</p>
              ) : (
                <ul className="mt-4 space-y-2.5">
                  {recent.map((attempt, index) => (
                    <li
                      key={`${attempt.at}-${index}`}
                      className="flex items-center justify-between gap-3 text-[12px]"
                    >
                      <Link
                        href={`/dashboard/exercises/${attempt.exerciseId}`}
                        transitionTypes={["nav-forward"]}
                        className="truncate font-medium text-ink hover:text-terracotta-deep"
                      >
                        {EXERCISE_BY_ID[attempt.exerciseId]?.topic[language] ??
                          attempt.exerciseId}
                      </Link>
                      <Badge variant={attempt.correct ? "sage" : "accent"}>
                        {attempt.correct ? "✓" : attempt.category ?? "×"}
                      </Badge>
                    </li>
                  ))}
                </ul>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </PortalPage>
  );
}
