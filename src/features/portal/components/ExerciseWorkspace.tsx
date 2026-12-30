"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, Lightbulb, X } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card, CardContent } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { cn } from "@/utils/cn";
import { CHAPTER_BY_SLUG, EXERCISES } from "../constants/exercises";
import { useProgress } from "../hooks/useProgress";
import { checkAnswer } from "../lib/math-engine";
import type { CheckResult, Exercise } from "../types/exercise";
import { TutorPanel } from "./TutorPanel";

const LABELS = {
  fr: {
    answer: "Votre réponse",
    placeholder: "Ex. 2*x, sin(x), exp(x), x^2/3 + C",
    validate: "Valider",
    hint: "Indice",
    next: "Exercice suivant",
    correct: "Exact",
    incorrect: "À corriger",
    expected: "Réponse attendue",
    syntax: "Syntaxe",
    retry: "Réessayer",
    allHints: "Tous les indices ont été affichés",
  },
  en: {
    answer: "Your answer",
    placeholder: "E.g. 2*x, sin(x), exp(x), x^2/3 + C",
    validate: "Check",
    hint: "Hint",
    next: "Next exercise",
    correct: "Correct",
    incorrect: "Needs work",
    expected: "Expected answer",
    syntax: "Syntax",
    retry: "Try again",
    allHints: "All hints revealed",
  },
};

export function ExerciseWorkspace({ exercise }: { exercise: Exercise }) {
  const { language } = useLanguage();
  const { recordAttempt } = useProgress();
  const t = LABELS[language];
  const chapter = CHAPTER_BY_SLUG[exercise.chapter];

  const [answer, setAnswer] = useState("");
  const [result, setResult] = useState<CheckResult | null>(null);
  const [hintsShown, setHintsShown] = useState(0);

  const nextExercise = useMemo(() => {
    const index = EXERCISES.findIndex((item) => item.id === exercise.id);
    return EXERCISES[(index + 1) % EXERCISES.length];
  }, [exercise.id]);

  function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    const check = checkAnswer(exercise, answer);
    setResult(check);
    if (check.status !== "invalid") {
      recordAttempt({
        exerciseId: exercise.id,
        correct: check.status === "correct",
        category: check.category,
        answer,
        hintsUsed: hintsShown,
      });
    }
  }

  return (
    <div className="grid gap-6 xl:grid-cols-[1.25fr_0.75fr]">
      <div className="space-y-5">
        <div className="flex flex-wrap items-center gap-2">
          <Link
            href={`/dashboard/chapitres/${exercise.chapter}`}
            transitionTypes={["nav-back"]}
            className="text-[12px] font-semibold text-ink-soft hover:text-ink"
          >
            {chapter.number} · {chapter.name[language]}
          </Link>
          <span className="text-ink-soft/50">/</span>
          <span className="font-mono text-[11px] text-terracotta">
            {exercise.topic[language]}
          </span>
        </div>

        <Card className="p-6 sm:p-8">
          <div className="flex items-center justify-between gap-3">
            <Badge variant="accent">
              {language === "fr" ? "Exercice" : "Exercise"} {exercise.index}
            </Badge>
            <Badge variant="outline">{exercise.difficulty}</Badge>
          </div>

          <h1 className="mt-6 font-display text-[clamp(1.9rem,3.4vw,2.8rem)] leading-[1.12] text-ink">
            {exercise.prompt[language]}
          </h1>

          <form onSubmit={onSubmit} className="mt-8">
            <label
              htmlFor="answer-input"
              className="mb-2 block font-mono text-[10px] uppercase tracking-[0.18em] text-ink-soft"
            >
              {t.answer}
            </label>
            <div className="flex flex-col gap-2 sm:flex-row">
              <Input
                id="answer-input"
                value={answer}
                onChange={(event) => setAnswer(event.target.value)}
                placeholder={t.placeholder}
                autoComplete="off"
                spellCheck={false}
              />
              <Button type="submit" size="lg" className="shrink-0">
                {t.validate}
              </Button>
            </div>
          </form>

          {result && (
            <div
              role="status"
              className={cn(
                "mt-6 rounded-2xl border p-5",
                result.status === "correct"
                  ? "border-sage/30 bg-sage/10"
                  : "border-terracotta/30 bg-terracotta/8",
              )}
            >
              <div className="flex items-center gap-2">
                <span
                  className={cn(
                    "flex h-6 w-6 items-center justify-center rounded-full text-cream-0",
                    result.status === "correct" ? "bg-sage" : "bg-terracotta",
                  )}
                >
                  {result.status === "correct" ? (
                    <Check className="h-3.5 w-3.5" />
                  ) : (
                    <X className="h-3.5 w-3.5" />
                  )}
                </span>
                <p className="text-[13px] font-semibold text-ink">
                  {result.status === "correct"
                    ? t.correct
                    : result.status === "invalid"
                      ? t.syntax
                      : t.incorrect}
                </p>
                {result.category && result.status === "incorrect" && (
                  <Badge variant="accent" className="ml-auto">
                    {result.category}
                  </Badge>
                )}
              </div>
              <p className="mt-3 text-[13px] leading-relaxed text-ink">
                {result.message[language]}
              </p>
              {result.expected && result.status !== "correct" && (
                <p className="mt-3 font-mono text-[11px] text-ink-soft">
                  {t.expected} : <span className="text-ink">{result.expected}</span>
                </p>
              )}
              {result.status === "correct" && (
                <Link
                  href={`/dashboard/exercises/${nextExercise.id}`}
                  transitionTypes={["nav-forward"]}
                  className="mt-4 inline-flex items-center gap-1.5 text-[12px] font-semibold text-terracotta-deep hover:text-ink"
                >
                  {t.next}
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              )}
            </div>
          )}
        </Card>

        <Card>
          <CardContent className="flex flex-wrap items-center justify-between gap-3 p-5">
            <div className="flex items-center gap-2 text-[12px] font-semibold text-ink">
              <Lightbulb className="h-4 w-4 text-gold" />
              {t.hint} {hintsShown > 0 ? `${hintsShown}/3` : ""}
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setHintsShown((count) => Math.min(3, count + 1))}
              disabled={hintsShown >= 3}
            >
              {hintsShown >= 3 ? t.allHints : `${t.hint} ${hintsShown + 1}`}
            </Button>
          </CardContent>
          {hintsShown > 0 && (
            <div className="space-y-2 border-t border-ink/8 px-5 pb-5 pt-4">
              {exercise.hints.slice(0, hintsShown).map((hint, index) => (
                <p
                  key={index}
                  className="flex items-start gap-2.5 text-[13px] leading-relaxed text-ink-soft"
                >
                  <span className="mt-1 font-mono text-[10px] text-terracotta">
                    0{index + 1}
                  </span>
                  {hint[language]}
                </p>
              ))}
            </div>
          )}
        </Card>
      </div>

      <TutorPanel
        exerciseId={exercise.id}
        category={result?.status === "incorrect" ? result.category : undefined}
      />
    </div>
  );
}
