"use client";

import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import { Badge } from "@/components/ui/Badge";
import { CHAPTERS, getChapterExercises } from "../constants/exercises";
import { useProgress } from "../hooks/useProgress";
import { PortalPage } from "./PortalPage";

export function ExerciseCatalog() {
  const { language } = useLanguage();
  const { progress } = useProgress();

  return (
    <PortalPage>
      <p className="font-mono text-[10px] tracking-[0.22em] text-terracotta">
        {language === "fr" ? "CATALOGUE · ANALYSE 1" : "CATALOGUE · ANALYSE 1"}
      </p>
      <h1 className="mt-3 font-display text-[clamp(2.4rem,4.5vw,3.8rem)] leading-none text-ink">
        {language === "fr" ? "Tous les exercices" : "All exercises"}
      </h1>

      <div className="mt-10 space-y-10">
        {CHAPTERS.map((chapter) => {
          const exercises = getChapterExercises(chapter.slug);
          return (
            <section key={chapter.slug}>
              <div className="flex items-center justify-between">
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
                      className="glass group flex items-center justify-between gap-3 rounded-2xl p-4 transition-all duration-300 hover:-translate-y-1 hover:border-terracotta/35"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-[10px] text-terracotta">
                            {chapter.number}.{exercise.index}
                          </span>
                          <Badge variant="outline">{exercise.difficulty}</Badge>
                          {state?.solved && (
                            <Badge variant="sage">
                              <Check className="h-3 w-3" />
                              {language === "fr" ? "Résolu" : "Solved"}
                            </Badge>
                          )}
                        </div>
                        <p className="mt-2 truncate font-display text-lg text-ink">
                          {exercise.prompt[language]}
                        </p>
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
