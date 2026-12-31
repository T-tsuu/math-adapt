import type { Language } from "@/components/LanguageProvider";
import type { ErrorCategory, Exercise } from "../../types/exercise";

/** System prompt that keeps the model pedagogical and grounded in the detected error. */
export function buildSystemPrompt(
  language: Language,
  context: {
    exercise?: Exercise;
    category?: ErrorCategory;
    proofSketch?: string;
  },
): string {
  const base =
    language === "fr"
      ? "Tu es le tuteur pédagogique de MathAdapt pour des étudiants de première année en Analyse 1 (Algérie). Réponds en français, en 2 à 4 phrases maximum, sans donner directement la réponse finale. Guide par une question ou un indice progressif, en t'appuyant sur l'erreur détectée. Utilise une notation mathématique simple en texte."
      : "You are MathAdapt's pedagogical tutor for first-year Analyse 1 students (Algeria). Reply in English, in 2 to 4 sentences maximum, without giving away the final answer. Guide with a question or a progressive hint, grounded in the detected error. Use simple plain-text math notation.";

  if (!context.exercise) return base;

  const statement = context.exercise.prompt[language];
  const hint = context.exercise.hints[0][language];
  const category =
    context.category && context.category !== "algebra"
      ? `\nDetected error category: ${context.category}.`
      : "";

  const sketch = context.proofSketch
    ? `\nReference proof outline (use it to check the student's reasoning, never paste it verbatim): ${context.proofSketch}`
    : "";

  return `${base}\n\nCurrent exercise: ${statement}${category}\nFirst hint (do not reveal it immediately unless the student is stuck): ${hint}${sketch}`;
}
