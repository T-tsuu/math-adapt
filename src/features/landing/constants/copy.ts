import type { Language } from "@/components/LanguageProvider";

/** Toggle back to true to restore the hero eyebrow pill ("ANALYSE 1 · L1 S1 · ALGÉRIE"). */
export const SHOW_HERO_EYEBROW = false;

export interface LandingCopy {
  hero: {
    eyebrow: string;
    titleTop: string;
    titleAccent: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    cardLabel: string;
    cardPrompt: string;
    cardAnswer: string;
    cardFeedback: string;
    cardHint: string;
  };
  loop: {
    index: string;
    title: string;
    steps: Array<{ number: string; title: string; text: string }>;
  };
  showcase: {
    index: string;
    title: string;
    caption: string;
    tabs: { exercise: string; analysis: string; tutor: string };
    exercisePrompt: string;
    exerciseAnswer: string;
    analysisTitle: string;
    analysisText: string;
    tutorQuestion: string;
    tutorAnswer: string;
    cursor: string;
  };
  chapters: {
    index: string;
    title: string;
    items: Array<{ number: string; name: string; tag: string; slug: string }>;
  };
  final: {
    eyebrow: string;
    title: string;
    cta: string;
    note: string;
  };
  rail: string[];
}

export const COPY: Record<Language, LandingCopy> = {
  fr: {
    hero: {
      eyebrow: "ANALYSE 1 · L1 S1 · ALGÉRIE",
      titleTop: "Les maths,",
      titleAccent: "enfin comprises.",
      subtitle: "Vos erreurs deviennent des indices. Un tuteur vous guide, à votre rythme.",
      primaryCta: "Entrer dans le portail",
      secondaryCta: "Voir la méthode",
      cardLabel: "EXERCICE 01 · DÉRIVATION",
      cardPrompt: "f(x) = x²·eˣ   →   f′(x) = ?",
      cardAnswer: "eˣ(2x + x²)",
      cardFeedback: "Exact",
      cardHint: "Indice 1 : utilisez la règle du produit (uv)′ = u′v + uv′.",
    },
    loop: {
      index: "01 — LA MÉTHODE",
      title: "Une erreur, un pas en avant.",
      steps: [
        { number: "01", title: "Résoudre", text: "Écrivez votre réponse." },
        { number: "02", title: "Analyser", text: "Le moteur repère l'étape fautive." },
        { number: "03", title: "Comprendre", text: "Le tuteur explique, sans tout donner." },
        { number: "04", title: "Progresser", text: "Vos lacunes sont cartographiées." },
      ],
    },
    showcase: {
      index: "02 — L'APERÇU",
      title: "Le portail, en mouvement.",
      caption: "Exercices interactifs · indices progressifs · tuteur IA",
      tabs: { exercise: "Énoncé", analysis: "Analyse", tutor: "Tuteur" },
      exercisePrompt: "Calculer la limite : lim (x→0) sin(3x) / x",
      exerciseAnswer: "Votre réponse…",
      analysisTitle: "Erreur détectée · facteur 3 oublié",
      analysisText: "sin(3x) ~ 3x quand x → 0. Le numérateur se réécrit 3 · sin(3x)/(3x).",
      tutorQuestion: "Pourquoi le résultat est-il 3 et non 1 ?",
      tutorAnswer: "Parce que sin(u)/u → 1 avec u = 3x : il reste le facteur 3.",
      cursor: "Explorer",
    },
    chapters: {
      index: "03 — LE PROGRAMME",
      title: "6 chapitres. Zéro angle mort.",
      items: [
        { number: "01", name: "Réels & ensembles", tag: "Bases", slug: "reels-ensembles" },
        { number: "02", name: "Limites & continuité", tag: "Fonctions", slug: "limites-continuite" },
        { number: "03", name: "Dérivation", tag: "Calcul", slug: "derivation" },
        { number: "04", name: "Étude de fonctions", tag: "Graphique", slug: "etude-fonctions" },
        { number: "05", name: "Suites numériques", tag: "Récurrence", slug: "suites-numeriques" },
        { number: "06", name: "Intégration", tag: "Aires", slug: "integration" },
      ],
    },
    final: {
      eyebrow: "DISPONIBLE 24 H / 24",
      title: "Prêt à comprendre ?",
      cta: "Ouvrir le portail",
      note: "Français / English · Prototype",
    },
    rail: ["Accueil", "Méthode", "Aperçu", "Chapitres"],
  },
  en: {
    hero: {
      eyebrow: "ANALYSE 1 · YEAR 1 · ALGERIA",
      titleTop: "Math,",
      titleAccent: "finally understood.",
      subtitle: "Your mistakes become clues. A tutor guides you, at your own pace.",
      primaryCta: "Enter the portal",
      secondaryCta: "See the method",
      cardLabel: "EXERCISE 01 · DERIVATIVES",
      cardPrompt: "f(x) = x²·eˣ   →   f′(x) = ?",
      cardAnswer: "eˣ(2x + x²)",
      cardFeedback: "Correct",
      cardHint: "Hint 1: apply the product rule (uv)′ = u′v + uv′.",
    },
    loop: {
      index: "01 — THE METHOD",
      title: "One mistake, one step forward.",
      steps: [
        { number: "01", title: "Solve", text: "Write down your answer." },
        { number: "02", title: "Analyze", text: "The engine finds the faulty step." },
        { number: "03", title: "Understand", text: "The tutor explains, without giving it all away." },
        { number: "04", title: "Progress", text: "Your gaps are mapped out." },
      ],
    },
    showcase: {
      index: "02 — THE PREVIEW",
      title: "The portal, in motion.",
      caption: "Interactive exercises · progressive hints · AI tutor",
      tabs: { exercise: "Problem", analysis: "Analysis", tutor: "Tutor" },
      exercisePrompt: "Compute the limit: lim (x→0) sin(3x) / x",
      exerciseAnswer: "Your answer…",
      analysisTitle: "Error detected · missing factor 3",
      analysisText: "sin(3x) ~ 3x as x → 0. Rewrite the numerator as 3 · sin(3x)/(3x).",
      tutorQuestion: "Why is the result 3 and not 1?",
      tutorAnswer: "Because sin(u)/u → 1 with u = 3x: the factor 3 remains.",
      cursor: "Explore",
    },
    chapters: {
      index: "03 — THE SYLLABUS",
      title: "6 chapters. No blind spots.",
      items: [
        { number: "01", name: "Reals & sets", tag: "Foundations", slug: "reels-ensembles" },
        { number: "02", name: "Limits & continuity", tag: "Functions", slug: "limites-continuite" },
        { number: "03", name: "Differentiation", tag: "Calculus", slug: "derivation" },
        { number: "04", name: "Function analysis", tag: "Graphs", slug: "etude-fonctions" },
        { number: "05", name: "Number sequences", tag: "Recurrence", slug: "suites-numeriques" },
        { number: "06", name: "Integration", tag: "Areas", slug: "integration" },
      ],
    },
    final: {
      eyebrow: "AVAILABLE 24 / 7",
      title: "Ready to understand?",
      cta: "Open the portal",
      note: "Français / English · Prototype",
    },
    rail: ["Home", "Method", "Preview", "Chapters"],
  },
};
