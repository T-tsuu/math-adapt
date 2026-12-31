"use client";

import { useState } from "react";
import { useLanguage } from "@/components/LanguageProvider";
import { cn } from "@/utils/cn";
import { CHAPTERS, EXERCISES } from "../constants/exercises";
import { PortalPage } from "./PortalPage";
import { TutorPanel } from "./TutorPanel";

export function TutorStandalone() {
  const { language } = useLanguage();
  const [exerciseId, setExerciseId] = useState<string | undefined>(undefined);

  return (
    <PortalPage className="max-w-4xl">
      <p className="font-mono text-[10px] tracking-[0.22em] text-terracotta">
        {language === "fr" ? "TUTEUR INTELLIGENT · 24H/24" : "INTELLIGENT TUTOR · 24/7"}
      </p>
      <h1 className="mt-3 font-display text-[clamp(2.4rem,4.5vw,3.8rem)] leading-none text-ink">
        {language === "fr" ? "Parlez à votre tuteur" : "Talk to your tutor"}
      </h1>
      <p className="mt-4 max-w-xl text-[14px] leading-relaxed text-ink-soft">
        {language === "fr"
          ? "Choisissez un exercice pour ancrer la conversation, ou posez une question libre sur Analyse 1."
          : "Pick an exercise to ground the conversation, or ask anything about Analyse 1."}
      </p>

      <div className="mt-7 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setExerciseId(undefined)}
          className={cn(
            "rounded-full border px-3.5 py-1.5 text-[11px] font-semibold transition-colors duration-300",
            !exerciseId
              ? "border-ink bg-ink text-cream-0"
              : "border-ink/12 text-ink-soft hover:text-ink",
          )}
        >
          {language === "fr" ? "Cours libre" : "Free chat"}
        </button>
        {CHAPTERS.map((chapter) => (
          <button
            key={chapter.slug}
            type="button"
            onClick={() => {
              const first = EXERCISES.find((item) => item.chapter === chapter.slug);
              setExerciseId(first?.id);
            }}
            className="rounded-full border border-ink/12 px-3.5 py-1.5 text-[11px] font-semibold text-ink-soft transition-colors duration-300 hover:border-terracotta/40 hover:text-terracotta-deep"
          >
            {chapter.number} · {chapter.name[language]}
          </button>
        ))}
      </div>

      {exerciseId && (
        <div className="mt-4">
          <label
            htmlFor="tutor-exercise"
            className="mb-2 block font-mono text-[10px] uppercase tracking-wider text-ink-soft"
          >
            {language === "fr" ? "Exercice contextuel" : "Exercise context"}
          </label>
          <select
            id="tutor-exercise"
            value={exerciseId}
            onChange={(event) => setExerciseId(event.target.value)}
            className="w-full rounded-2xl border border-ink/12 bg-cream-0/90 px-4 py-3 text-[13px] text-ink focus-visible:outline-2 focus-visible:outline-terracotta"
          >
            {EXERCISES.map((exercise) => (
              <option key={exercise.id} value={exercise.id}>
                {CHAPTERS.find((c) => c.slug === exercise.chapter)?.number}.
                {exercise.index} · {exercise.topic[language]}
              </option>
            ))}
          </select>
        </div>
      )}

      <div className="mt-7">
        <TutorPanel key={exerciseId ?? "free"} exerciseId={exerciseId} />
      </div>
    </PortalPage>
  );
}
