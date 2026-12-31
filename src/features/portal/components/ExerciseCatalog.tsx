"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import { MathText } from "@/components/MathText";
import { Badge } from "@/components/ui/Badge";
import { cn } from "@/utils/cn";
import { CHAPTERS, EXERCISES, getChapterExercises } from "../constants/exercises";
import { useProgress } from "../hooks/useProgress";
import type { Difficulty } from "../types/exercise";
import { PortalPage } from "./PortalPage";

type Filter = "all" | Difficulty | "proof";

export function ExerciseCatalog() {
  const { language } = useLanguage();
  const { progress } = useProgress();
  const [filter, setFilter] = useState<Filter>("all");

  const filters: Array<{ key: Filter; fr: string; en: string }> = [
    { key: "all", fr: "Tous", en: "All" },
    { key: "facile", fr: "Facile", en: "Easy" },
    { key: "moyen", fr: "Moyen", en: "Medium" },
    { key: "difficile", fr: "Difficile", en: "Hard" },
    { key: "proof", fr: "Démonstration", en: "Proof" },
  ];

  const matches = (difficulty: Difficulty, kind?: string) =>
    filter === "all" ||
    (filter === "proof" ? kind === "proof" : difficulty === filter);

  return (
    <PortalPage>
      <p className="font-mono text-[10px] tracking-[0.22em] text-terracotta">
        CATALOGUE · ANALYSE 1
      </p>
      <h1 className="mt-3 font-display text-[clamp(2.4rem,4.5vw,3.8rem)] leading-none text-ink max-sm:text-3xl">
        {language === "fr" ? "Tous les exercices" : "All exercises"}
      </h1>

      <div className="mt-6 flex flex-wrap gap-2 max-sm:gap-1.5">
        {filters.map((item) => (
          <button
            key={item.key}
            type="button"
            onClick={() => setFilter(item.key)}
            aria-pressed={filter === item.key}
            className={cn(
              "rounded-full border px-3.5 py-1.5 text-[11px] font-semibold transition-all duration-300 max-sm:px-3 max-sm:text-[10px]",
              filter === item.key
                ? "border-ink bg-ink text-cream-0"
                : "border-ink/12 text-ink-soft hover:border-terracotta/40 hover:text-ink",
            )}
          >
            {item[language]}
          </button>
        ))}
      </div>

      <p className="mt-4 font-mono text-[10px] text-ink-soft">
        {EXERCISES.filter((e) => matches(e.difficulty, e.kind)).length} /{" "}
        {EXERCISES.length}
      </p>

      <div className="mt-8 space-y-10 max-sm:mt-6 max-sm:space-y-7">
        {CHAPTERS.map((chapter) => {
          const exercises = getChapterExercises(chapter.slug).filter((exercise) =>
            matches(exercise.difficulty, exercise.kind),
          );
          if (exercises.length === 0) return null;
          return (
            <section key={chapter.slug}>
              <div className="flex items-center justify-between max-sm:flex-wrap max-sm:gap-1">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs text-terracotta">
                    {chapter.number}
                  </span>
                  <h2 className="font-display text-2xl text-ink">
                    {chapter.name[language]}
                  </h2>
                </div>
                <Link
                  href={`/dashboard/chapitres/${chapter.slug}`}
                  transitionTypes={["nav-forward"]}
                  className="text-[11px] font-semibold text-ink-soft hover:text-terracotta-deep"
                >
                  {language === "fr" ? "Ouvrir le chapitre" : "Open chapter"}
                </Link>
              </div>

              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {exercises.map((exercise) => {
                  const state = progress.exercises[exercise.id];
                  return (
                    <Link
                      key={exercise.id}
                      href={`/dashboard/exercises/${exercise.id}`}
                      transitionTypes={["nav-forward"]}
                      className="glass group flex items-center justify-between gap-3 rounded-2xl p-4 transition-all duration-300 hover:-translate-y-1 hover:border-terracotta/35 max-sm:p-3.5"
                    >
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-mono text-[10px] text-terracotta">
                            {chapter.number}.{exercise.index}
                          </span>
                          <Badge variant="outline">{exercise.difficulty}</Badge>
                          {exercise.kind === "proof" && (
                            <Badge variant="accent">
                              {language === "fr" ? "Démo" : "Proof"}
                            </Badge>
                          )}
                          {state?.solved && (
                            <Badge variant="sage">
                              <Check className="h-3 w-3" />
                              {language === "fr" ? "Résolu" : "Solved"}
                            </Badge>
                          )}
                        </div>
                        <p className="mt-2 font-display text-lg text-ink sm:hidden">
                          {language === "fr" ? "Exercice" : "Exercise"} {exercise.index} ·{" "}
                          {exercise.topic[language]}
                        </p>
                        <MathText
                          text={exercise.prompt[language]}
                          as="span"
                          className="mt-2 hidden truncate font-display text-lg text-ink sm:block"
                        />
                      </div>
                      <ArrowRight className="h-4 w-4 shrink-0 text-ink-soft transition-transform duration-300 group-hover:translate-x-1 group-hover:text-terracotta" />
                    </Link>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </PortalPage>
  );
}
