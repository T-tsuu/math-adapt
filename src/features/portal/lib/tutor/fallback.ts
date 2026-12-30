import type { Language } from "@/components/LanguageProvider";
import type { ErrorCategory, Exercise } from "../../types/exercise";

interface FallbackContext {
  language: Language;
  exercise?: Exercise;
  category?: ErrorCategory;
}

const CATEGORY_TIPS: Record<ErrorCategory, { fr: string; en: string }> = {
  syntax: {
    fr: "Écrivez les multiplications explicitement (2*x) et utilisez exp(x), log(x), sqrt(x).",
    en: "Write multiplications explicitly (2*x) and use exp(x), log(x), sqrt(x).",
  },
  sign: {
    fr: "Vérifiez chaque changement de signe, en particulier après une soustraction ou une dérivée.",
    en: "Check every sign change, especially after a subtraction or a derivative.",
  },
  factor: {
    fr: "Un coefficient a été oublié ou mal simplifié : reprenez le facteur multiplicateur étape par étape.",
    en: "A coefficient was missed or mis-simplified: track the multiplicative factor step by step.",
  },
  constant: {
    fr: "Pour une primitive indéfinie, ajoutez toujours la constante d'intégration + C.",
    en: "For an indefinite antiderivative, always add the integration constant + C.",
  },
  "chain-rule": {
    fr: "Pensez à la dérivation composée : multipliez par la dérivée de la fonction intérieure.",
    en: "Remember the chain rule: multiply by the derivative of the inner function.",
  },
  algebra: {
    fr: "Reprenez le calcul algébrique lentement et simplifiez chaque terme.",
    en: "Work through the algebra slowly and simplify each term.",
  },
  domain: {
    fr: "Vérifiez le domaine de définition avant de simplifier ou d'évaluer.",
    en: "Check the domain before simplifying or evaluating.",
  },
  method: {
    fr: "La méthode n'est pas la bonne : identifiez d'abord la forme de l'expression.",
    en: "The approach needs adjusting: identify the form of the expression first.",
  },
};

/** Deterministic local tutor response used when no OpenRouter key is configured or the API fails. */
export function buildFallbackReply({
  language,
  exercise,
  category,
}: FallbackContext): string {
  if (exercise) {
    const tip = category ? CATEGORY_TIPS[category][language] : undefined;
    const hint = exercise.hints[0][language];
    if (language === "fr") {
      return `${tip ? `${tip}\n\n` : ""}Indice 1 · ${exercise.topic.fr} : ${hint}`;
    }
    return `${tip ? `${tip}\n\n` : ""}Hint 1 · ${exercise.topic.en}: ${hint}`;
  }

  if (language === "fr") {
    return "Je suis votre tuteur MathAdapt. Choisissez un exercice pour obtenir une aide ciblée sur votre erreur, ou posez une question sur le cours d'Analyse 1.";
  }
  return "I'm your MathAdapt tutor. Pick an exercise for help targeted at your mistake, or ask a question about Analyse 1.";
}
