"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import { MathText } from "@/components/MathText";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Progress } from "@/components/ui/Progress";
import { getChapterExercises } from "../constants/exercises";
import { useProgress } from "../hooks/useProgress";
import { chapterMastery } from "../lib/progress";
import type { Chapter } from "../types/exercise";
import { PortalPage } from "./PortalPage";

export function ChapterView({ chapter }: { chapter: Chapter }) {
  const { language } = useLanguage();
  const { progress } = useProgress();
  const exercises = getChapterExercises(chapter.slug);
  const mastery = chapterMastery(progress, chapter.slug);

  return (
    <PortalPage>
      <Link
        href="/dashboard/exercises"
        transitionTypes={["nav-back"]}
        className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-ink-soft hover:text-ink"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        {language === "fr" ? "Tous les exercices" : "All exercises"}
      </Link>

      <div className="mt-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-mono text-[10px] tracking-[0.22em] text-terracotta">
            {language === "fr" ? "CHAPITRE" : "CHAPTER"} {chapter.number}
          </p>
          <h1 className="mt-3 font-display text-[clamp(2.4rem,4.5vw,3.8rem)] leading-none text-ink">
            {chapter.name[language]}
          </h1>
        </div>
        <Badge variant="accent">{chapter.tag[language]}</Badge>
      </div>

      <Card className="mt-8 p-6">
        <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-ink-soft">
          <span>{language === "fr" ? "Maîtrise" : "Mastery"}</span>
          <span className="text-ink">{mastery}%</span>
        </div>
        <Progress value={mastery} className="mt-3" />
      </Card>

      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        {exercises.map((exercise) => {
          const solved = progress.exercises[exercise.id]?.solved;
          return (
            <Link
              key={exercise.id}
              href={`/dashboard/exercises/${exercise.id}`}
              transitionTypes={["nav-forward"]}
              className="glass group flex items-center justify-between gap-3 rounded-2xl p-5 transition-all duration-300 hover:-translate-y-1 hover:border-terracotta/35"
            >
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[10px] text-terracotta">
                    {chapter.number}.{exercise.index}
                  </span>
                  <Badge variant="outline">{exercise.difficulty}</Badge>
                  {solved && (
                    <Badge variant="sage">
                      <Check className="h-3 w-3" />
                    </Badge>
                  )}
                </div>
                <p className="mt-3 font-display text-xl text-ink sm:hidden">
                  {language === "fr" ? "Exercice" : "Exercise"} {exercise.index}
                </p>
                <MathText
                  text={exercise.prompt[language]}
                  className="mt-3 hidden font-display text-xl text-ink sm:block"
                />
                <p className="mt-1 font-mono text-[10px] text-ink-soft">
                  {exercise.topic[language]}
                </p>
              </div>
              <ArrowRight className="h-4 w-4 shrink-0 text-ink-soft transition-transform duration-300 group-hover:translate-x-1 group-hover:text-terracotta" />
            </Link>
          );
        })}
      </div>

      <div className="mt-8">
        <Button asChild variant="outline" size="sm">
          <Link href="/dashboard/tutor" transitionTypes={["nav-forward"]}>
            {language === "fr" ? "Besoin d'aide ? Tuteur IA" : "Need help? AI Tutor"}
          </Link>
        </Button>
      </div>
    </PortalPage>
  );
}
