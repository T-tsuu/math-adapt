"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, Lightbulb, X } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import { MathText } from "@/components/MathText";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card, CardContent } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { cn } from "@/utils/cn";
import { CHAPTER_BY_SLUG, EXERCISES } from "../constants/exercises";
import { useProgress } from "../hooks/useProgress";
import { checkAnswer, checkCheckpoint } from "../lib/math-engine";
import type { CheckResult, Exercise } from "../types/exercise";
import { TutorPanel } from "./TutorPanel";

const LABELS = {
  fr: {
    answer: "Votre réponse",
    placeholder: "Ex. 2*x, sin(x), exp(x), x^2/3 + C",
    validate: "Valider",
    check: "Vérifier",
    hint: "Indice",
    next: "Exercice suivant",
    correct: "Exact",
    incorrect: "À corriger",
    expected: "Réponse attendue",
    nextHint: "Consulter l'indice",
    allHints: "Tous les indices ont été affichés — demandez au tuteur.",
    syntax: "Syntaxe",
    keySteps: "Étapes clés de la démonstration",
    proofDone: "Démonstration validée",
    proofIntro:
      "Validez les étapes clés ci-dessous, puis discutez de votre raisonnement avec le tuteur.",
  },
  en: {
    answer: "Your answer",
    placeholder: "E.g. 2*x, sin(x), exp(x), x^2/3 + C",
    validate: "Check",
    check: "Verify",
    hint: "Hint",
    next: "Next exercise",
    correct: "Correct",
    incorrect: "Needs work",
    expected: "Expected answer",
    nextHint: "Check hint",
    allHints: "All hints revealed — ask the tutor.",
    syntax: "Syntax",
    keySteps: "Key steps of the proof",
    proofDone: "Proof validated",
    proofIntro:
      "Validate the key steps below, then discuss your reasoning with the tutor.",
  },
};

function Feedback({
  result,
  t,
  language,
  nextHref,
  hintAction,
  hintMessage,
  showExpected,
}: {
  result: CheckResult;
  t: (typeof LABELS)["fr"];
  language: "fr" | "en";
  nextHref: string;
  hintAction?: { number: number; onClick: () => void };
  hintMessage?: string;
  showExpected?: boolean;
}) {
  return (
    <div
      role="status"
      className={cn(
        "mt-4 rounded-2xl border p-4",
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
      <MathText
        text={result.message[language]}
        className="mt-2 text-[13px] leading-relaxed text-ink"
      />
      {result.status === "incorrect" && hintAction && (
        <div className="mt-3">
          <button
            type="button"
            onClick={hintAction.onClick}
            className="inline-flex items-center gap-1.5 rounded-full border border-gold/40 bg-gold/12 px-3 py-1.5 text-[11px] font-semibold text-ink transition-colors duration-300 hover:border-terracotta/50 hover:bg-terracotta/12"
          >
            <Lightbulb className="h-3.5 w-3.5 text-gold" />
            {t.nextHint} {hintAction.number}
          </button>
        </div>
      )}
      {result.status === "incorrect" && showExpected && result.expected && (
        <p className="mt-3 font-mono text-[11px] text-ink-soft">
          {t.expected} :{" "}
          <MathText text={result.expected} as="span" className="text-ink" />
        </p>
      )}
      {result.status === "incorrect" && !hintAction && !showExpected && hintMessage && (
        <p className="mt-3 text-[11px] text-ink-soft">{hintMessage}</p>
      )}
      {result.status === "correct" && (
        <Link
          href={nextHref}
          transitionTypes={["nav-forward"]}
          className="mt-3 inline-flex items-center gap-1.5 text-[12px] font-semibold text-terracotta-deep hover:text-ink"
        >
          {t.next}
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      )}
    </div>
  );
}

export function ExerciseWorkspace({ exercise }: { exercise: Exercise }) {
  const { language } = useLanguage();
  const { recordAttempt } = useProgress();
  const t = LABELS[language];
  const chapter = CHAPTER_BY_SLUG[exercise.chapter];
  const isProof = exercise.kind === "proof" && (exercise.checkpoints?.length ?? 0) > 0;
  const checkpoints = exercise.checkpoints ?? [];

  const [answer, setAnswer] = useState("");
  const [result, setResult] = useState<CheckResult | null>(null);
  const [hintsShown, setHintsShown] = useState(0);

  // Proof mode state
  const [cpAnswers, setCpAnswers] = useState<Record<string, string>>({});
  const [cpResults, setCpResults] = useState<Record<string, CheckResult>>({});
  const [cpHints, setCpHints] = useState<Record<string, number>>({});
  const [proofDone, setProofDone] = useState(false);
  const [failureRecorded, setFailureRecorded] = useState(false);

  const nextExercise = useMemo(() => {
    const index = EXERCISES.findIndex((item) => item.id === exercise.id);
    return EXERCISES[(index + 1) % EXERCISES.length];
  }, [exercise.id]);
  const nextHref = `/dashboard/exercises/${nextExercise.id}`;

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

  function onCheckpointSubmit(event: React.FormEvent, checkpointId: string) {
    event.preventDefault();
    const checkpoint = checkpoints.find((item) => item.id === checkpointId);
    if (!checkpoint) return;

    const raw = cpAnswers[checkpointId] ?? "";
    const check = checkCheckpoint(checkpoint, raw);
    const updated = { ...cpResults, [checkpointId]: check };
    setCpResults(updated);

    if (check.status === "invalid") return;

    if (check.status === "incorrect" && !failureRecorded) {
      setFailureRecorded(true);
      recordAttempt({
        exerciseId: exercise.id,
        correct: false,
        category: check.category,
        answer: raw,
        hintsUsed: Object.values(cpHints).reduce((a, b) => a + b, 0),
      });
    }

    if (checkpoints.every((item) => updated[item.id]?.status === "correct")) {
      setProofDone(true);
      recordAttempt({
        exerciseId: exercise.id,
        correct: true,
        answer: "proof validated",
        hintsUsed: Object.values(cpHints).reduce((a, b) => a + b, 0),
      });
    }
  }

  const lastIncorrect = Object.values(cpResults).findLast(
    (item) => item.status === "incorrect",
  );
  const tutorCategory = isProof
    ? lastIncorrect?.category
    : result?.status === "incorrect"
      ? result.category
      : undefined;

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
            <div className="flex gap-2">
              {isProof && (
                <Badge variant="outline">
                  {language === "fr" ? "Démonstration" : "Proof"}
                </Badge>
              )}
              <Badge variant="outline">{exercise.difficulty}</Badge>
            </div>
          </div>

          <MathText
            text={exercise.prompt[language]}
            className="mt-6 font-display text-[clamp(1.5rem,2.8vw,2.3rem)] leading-[1.25] text-ink"
          />

          {isProof ? (
            <>
              <p className="mt-4 text-[13px] leading-relaxed text-ink-soft">
                {t.proofIntro}
              </p>
              <h2 className="mt-8 font-mono text-[10px] uppercase tracking-[0.2em] text-ink-soft">
                {t.keySteps}
              </h2>
              <div className="mt-4 space-y-4">
                {checkpoints.map((checkpoint, index) => {
                  const cpResult = cpResults[checkpoint.id];
                  const shown = cpHints[checkpoint.id] ?? 0;
                  const inputs = checkpoint.hints ?? [];
                  return (
                    <div
                      key={checkpoint.id}
                      className="rounded-2xl border border-ink/10 bg-cream-0/70 p-4"
                    >
                      <div className="flex items-center justify-between gap-3">
                        <MathText
                          text={checkpoint.prompt[language]}
                          as="span"
                          className="text-[13px] font-semibold text-ink"
                        />
                        <span className="font-mono text-[10px] text-terracotta">
                          0{index + 1}
                        </span>
                      </div>
                      <form
                        onSubmit={(event) => onCheckpointSubmit(event, checkpoint.id)}
                        className="mt-3 flex flex-col gap-2 sm:flex-row"
                      >
                        <Input
                          aria-label={`${t.answer} ${index + 1}`}
                          value={cpAnswers[checkpoint.id] ?? ""}
                          onChange={(event) =>
                            setCpAnswers((prev) => ({
                              ...prev,
                              [checkpoint.id]: event.target.value,
                            }))
                          }
                          placeholder={t.placeholder}
                          autoComplete="off"
                          spellCheck={false}
                        />
                        <Button type="submit" size="default" className="shrink-0">
                          {t.check}
                        </Button>
                      </form>
                      {cpResult && (
                        <Feedback
                          result={cpResult}
                          t={t}
                          language={language}
                          nextHref={nextHref}
                          hintAction={
                            cpResult.status === "incorrect" && shown < inputs.length
                              ? {
                                  number: shown + 1,
                                  onClick: () =>
                                    setCpHints((prev) => ({
                                      ...prev,
                                      [checkpoint.id]: shown + 1,
                                    })),
                                }
                              : undefined
                          }
                        />
                      )}
                      {shown > 0 && (
                        <div className="mt-3 space-y-1.5 border-t border-ink/8 pt-3">
                          {inputs.slice(0, shown).map((hint, i) => (
                            <MathText
                              key={i}
                              text={hint[language]}
                              className="text-[12px] leading-relaxed text-ink-soft"
                            />
                          ))}
                        </div>
                      )}
                      {shown < inputs.length && (
                        <button
                          type="button"
                          onClick={() =>
                            setCpHints((prev) => ({
                              ...prev,
                              [checkpoint.id]: shown + 1,
                            }))
                          }
                          className="mt-3 inline-flex items-center gap-1.5 text-[11px] font-semibold text-terracotta-deep hover:text-ink"
                        >
                          <Lightbulb className="h-3.5 w-3.5" />
                          {t.hint} {shown + 1}
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
              {proofDone && (
                <div className="mt-5 rounded-2xl border border-sage/30 bg-sage/10 p-4">
                  <p className="flex items-center gap-2 text-[13px] font-semibold text-ink">
                    <Check className="h-4 w-4 text-sage" />
                    {t.proofDone}
                  </p>
                  <Link
                    href={nextHref}
                    transitionTypes={["nav-forward"]}
                    className="mt-3 inline-flex items-center gap-1.5 text-[12px] font-semibold text-terracotta-deep hover:text-ink"
                  >
                    {t.next}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              )}
            </>
          ) : (
            <>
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
                <Feedback
                  result={result}
                  t={t}
                  language={language}
                  nextHref={nextHref}
                  hintAction={
                    result.status === "incorrect" && hintsShown < 2
                      ? {
                          number: hintsShown + 1,
                          onClick: () => setHintsShown((count) => Math.min(3, count + 1)),
                        }
                      : undefined
                  }
                  showExpected={result.status === "incorrect" && hintsShown >= 2}
                  hintMessage={t.allHints}
                />
              )}
            </>
          )}
        </Card>

        {!isProof && (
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
                  <div
                    key={index}
                    className="flex items-start gap-2.5 text-[13px] leading-relaxed text-ink-soft"
                  >
                    <span className="mt-1 font-mono text-[10px] text-terracotta">
                      0{index + 1}
                    </span>
                    <MathText text={hint[language]} />
                  </div>
                ))}
              </div>
            )}
          </Card>
        )}
      </div>

      <div className="xl:-mt-10 xl:sticky xl:top-4 xl:self-start">
        <TutorPanel
          exerciseId={exercise.id}
          category={tutorCategory}
          proofSketch={exercise.proofSketch}
        />
      </div>
    </div>
  );
}
