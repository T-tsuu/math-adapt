import type { Chapter, ChapterSlug, Exercise } from "../types/exercise";

export const CHAPTERS: Chapter[] = [
  {
    slug: "reels-ensembles",
    number: "01",
    name: { fr: "Réels & ensembles", en: "Reals & sets" },
    tag: { fr: "Bases", en: "Foundations" },
  },
  {
    slug: "limites-continuite",
    number: "02",
    name: { fr: "Limites & continuité", en: "Limits & continuity" },
    tag: { fr: "Fonctions", en: "Functions" },
  },
  {
    slug: "derivation",
    number: "03",
    name: { fr: "Dérivation", en: "Differentiation" },
    tag: { fr: "Calcul", en: "Calculus" },
  },
  {
    slug: "etude-fonctions",
    number: "04",
    name: { fr: "Étude de fonctions", en: "Function analysis" },
    tag: { fr: "Graphique", en: "Graphs" },
  },
  {
    slug: "suites-numeriques",
    number: "05",
    name: { fr: "Suites numériques", en: "Number sequences" },
    tag: { fr: "Récurrence", en: "Recurrence" },
  },
  {
    slug: "integration",
    number: "06",
    name: { fr: "Intégration", en: "Integration" },
    tag: { fr: "Aires", en: "Areas" },
  },
];

export const CHAPTER_BY_SLUG: Record<ChapterSlug, Chapter> = Object.fromEntries(
  CHAPTERS.map((chapter) => [chapter.slug, chapter]),
) as Record<ChapterSlug, Chapter>;

export const EXERCISES: Exercise[] = [
  // 01 — Réels & ensembles
  {
    id: "reels-01",
    chapter: "reels-ensembles",
    index: 1,
    difficulty: "facile",
    topic: { fr: "Fractions", en: "Fractions" },
    prompt: { fr: "Simplifier : 3/4 + 5/6", en: "Simplify: 3/4 + 5/6" },
    answer: "19/12",
    answerDisplay: "19/12",
    hints: [
      { fr: "Cherchez un dénominateur commun.", en: "Find a common denominator." },
      { fr: "Le dénominateur commun est 12.", en: "The common denominator is 12." },
      { fr: "3/4 = 9/12 et 5/6 = 10/12.", en: "3/4 = 9/12 and 5/6 = 10/12." },
    ],
    commonMistakes: [
      {
        answer: "8/10",
        category: "algebra",
        message: {
          fr: "On n'additionne pas les numérateurs et les dénominateurs séparément.",
          en: "Don't add numerators and denominators separately.",
        },
      },
    ],
  },
  {
    id: "reels-02",
    chapter: "reels-ensembles",
    index: 2,
    difficulty: "facile",
    topic: { fr: "Équation du 1er degré", en: "Linear equation" },
    prompt: { fr: "Résoudre : 2x − 5 = 9", en: "Solve: 2x − 5 = 9" },
    answer: "7",
    answerDisplay: "x = 7",
    hints: [
      { fr: "Isolez le terme en x.", en: "Isolate the x term." },
      { fr: "Ajoutez 5 des deux côtés.", en: "Add 5 to both sides." },
      { fr: "2x = 14, puis divisez par 2.", en: "2x = 14, then divide by 2." },
    ],
    commonMistakes: [
      {
        answer: "2",
        category: "sign",
        message: {
          fr: "Attention au signe : 2x = 9 + 5, pas 9 − 5.",
          en: "Watch the sign: 2x = 9 + 5, not 9 − 5.",
        },
      },
      {
        answer: "12",
        category: "factor",
        message: {
          fr: "Il faut diviser 14 par 2, pas ajouter 5.",
          en: "Divide 14 by 2, don't add 5.",
        },
      },
    ],
  },
  {
    id: "reels-03",
    chapter: "reels-ensembles",
    index: 3,
    difficulty: "moyen",
    topic: { fr: "Intervalles", en: "Intervals" },
    prompt: {
      fr: "Intersection : [1, 5] ∩ [3, 7] (réponse : [a, b])",
      en: "Intersection: [1, 5] ∩ [3, 7] (answer: [a, b])",
    },
    answer: "[3, 5]",
    answerDisplay: "[3, 5]",
    hints: [
      { fr: "L'intersection garde les points communs aux deux intervalles.", en: "The intersection keeps points common to both intervals." },
      { fr: "La borne inférieure est le maximum des deux bornes gauche.", en: "The lower bound is the maximum of the left bounds." },
      { fr: "max(1, 3) = 3 et min(5, 7) = 5.", en: "max(1, 3) = 3 and min(5, 7) = 5." },
    ],
    commonMistakes: [
      {
        answer: "[1, 7]",
        category: "method",
        message: {
          fr: "[1, 7] est l'union, pas l'intersection.",
          en: "[1, 7] is the union, not the intersection.",
        },
      },
    ],
  },
  {
    id: "reels-04",
    chapter: "reels-ensembles",
    index: 4,
    difficulty: "facile",
    topic: { fr: "Valeur absolue", en: "Absolute value" },
    prompt: { fr: "Calculer : |−7| + 2³", en: "Compute: |−7| + 2³" },
    answer: "15",
    answerDisplay: "15",
    hints: [
      { fr: "La valeur absolue d'un nombre négatif est positive.", en: "The absolute value of a negative number is positive." },
      { fr: "|−7| = 7 et 2³ = 8.", en: "|−7| = 7 and 2³ = 8." },
      { fr: "Additionnez 7 et 8.", en: "Add 7 and 8." },
    ],
    commonMistakes: [
      {
        answer: "1",
        category: "sign",
        message: {
          fr: "|−7| = +7, pas −7. La valeur absolue est toujours positive.",
          en: "|−7| = +7, not −7. Absolute value is always non-negative.",
        },
      },
      {
        answer: "9",
        category: "factor",
        message: {
          fr: "2³ = 2 × 2 × 2 = 8, pas 2 × 3.",
          en: "2³ = 2 × 2 × 2 = 8, not 2 × 3.",
        },
      },
    ],
  },

  // 02 — Limites & continuité
  {
    id: "limites-01",
    chapter: "limites-continuite",
    index: 1,
    difficulty: "facile",
    topic: { fr: "Limite remarquable", en: "Standard limit" },
    prompt: { fr: "lim(x→0) sin(3x) / x = ?", en: "lim(x→0) sin(3x) / x = ?" },
    answer: "3",
    answerDisplay: "3",
    hints: [
      { fr: "Rappelez-vous : sin(u)/u → 1 quand u → 0.", en: "Recall: sin(u)/u → 1 as u → 0." },
      { fr: "Posez u = 3x, donc x = u/3.", en: "Let u = 3x, so x = u/3." },
      { fr: "sin(3x)/x = 3 · sin(3x)/(3x) → 3.", en: "sin(3x)/x = 3 · sin(3x)/(3x) → 3." },
    ],
    commonMistakes: [
      {
        answer: "1",
        category: "factor",
        message: {
          fr: "Facteur 3 oublié : sin(3x)/x = 3 · sin(3x)/(3x) → 3.",
          en: "Missing factor 3: sin(3x)/x = 3 · sin(3x)/(3x) → 3.",
        },
      },
      {
        answer: "-3",
        category: "sign",
        message: {
          fr: "Le facteur est positif : x et sin(3x) ont le même signe près de 0.",
          en: "The factor is positive: x and sin(3x) share the same sign near 0.",
        },
      },
    ],
  },
  {
    id: "limites-02",
    chapter: "limites-continuite",
    index: 2,
    difficulty: "difficile",
    topic: { fr: "Limite à l'infini", en: "Limit at infinity" },
    prompt: { fr: "lim(x→∞) (2x² + 1) / (x² − 3) = ?", en: "lim(x→∞) (2x² + 1) / (x² − 3) = ?" },
    answer: "2",
    answerDisplay: "2",
    hints: [
      { fr: "Divisez numérateur et dénominateur par la plus forte puissance.", en: "Divide numerator and denominator by the highest power." },
      { fr: "Divisez par x².", en: "Divide by x²." },
      { fr: "(2 + 1/x²) / (1 − 3/x²) → 2/1.", en: "(2 + 1/x²) / (1 − 3/x²) → 2/1." },
    ],
    commonMistakes: [
      {
        answer: "0",
        category: "method",
        message: {
          fr: "Les degrés sont égaux : la limite est le rapport des coefficients dominants, pas 0.",
          en: "Degrees are equal: the limit is the ratio of leading coefficients, not 0.",
        },
      },
      {
        answer: "2/3",
        category: "factor",
        message: {
          fr: "Le −3 est au numérateur du dénominateur après division par x² : il devient −3/x² → 0.",
          en: "After dividing by x², −3 becomes −3/x² → 0.",
        },
      },
    ],
  },
  {
    id: "limites-03",
    chapter: "limites-continuite",
    index: 3,
    difficulty: "moyen",
    topic: { fr: "Dérivée en 0", en: "Derivative at 0" },
    prompt: { fr: "lim(x→0) (exp(x) − 1) / x = ?", en: "lim(x→0) (exp(x) − 1) / x = ?" },
    answer: "1",
    answerDisplay: "1",
    hints: [
      { fr: "C'est le taux d'accroissement de exp en 0.", en: "This is the difference quotient of exp at 0." },
      { fr: "exp(0) = 1 et exp′(0) = exp(0).", en: "exp(0) = 1 and exp′(0) = exp(0)." },
      { fr: "exp(x) = 1 + x + o(x).", en: "exp(x) = 1 + x + o(x)." },
    ],
    commonMistakes: [
      {
        answer: "0",
        category: "method",
        message: {
          fr: "On ne peut pas remplacer directement par 0 (forme 0/0) : utilisez le développement de exp.",
          en: "You cannot substitute 0 directly (0/0 form): use the expansion of exp.",
        },
      },
      {
        answer: "e",
        category: "factor",
        message: {
          fr: "En 0, exp(0) = 1, donc la dérivée vaut 1, pas e.",
          en: "At 0, exp(0) = 1, so the derivative is 1, not e.",
        },
      },
    ],
  },
  {
    id: "limites-04",
    chapter: "limites-continuite",
    index: 4,
    difficulty: "facile",
    topic: { fr: "Forme indéterminée", en: "Indeterminate form" },
    prompt: { fr: "lim(x→1) (x² − 1) / (x − 1) = ?", en: "lim(x→1) (x² − 1) / (x − 1) = ?" },
    answer: "2",
    answerDisplay: "2",
    hints: [
      { fr: "Factorisez x² − 1.", en: "Factor x² − 1." },
      { fr: "x² − 1 = (x − 1)(x + 1).", en: "x² − 1 = (x − 1)(x + 1)." },
      { fr: "Simplifiez par (x − 1) puis remplacez x par 1.", en: "Cancel (x − 1), then substitute x = 1." },
    ],
    commonMistakes: [
      {
        answer: "0",
        category: "method",
        message: {
          fr: "0/0 est une forme indéterminée : factorisez avant de remplacer x par 1.",
          en: "0/0 is indeterminate: factor before substituting x = 1.",
        },
      },
      {
        answer: "1",
        category: "algebra",
        message: {
          fr: "Après simplification, il reste x + 1, qui vaut 2 en x = 1.",
          en: "After simplification, x + 1 remains, which equals 2 at x = 1.",
        },
      },
    ],
  },

  // 03 — Dérivation
  {
    id: "derivation-01",
    chapter: "derivation",
    index: 1,
    difficulty: "difficile",
    topic: { fr: "Règle du produit", en: "Product rule" },
    prompt: { fr: "f(x) = x²·exp(x). Donner f′(x).", en: "f(x) = x²·exp(x). Find f′(x)." },
    answer: "2*x*exp(x) + x^2*exp(x)",
    answerDisplay: "eˣ(2x + x²)",
    hints: [
      { fr: "Utilisez (uv)′ = u′v + uv′.", en: "Use (uv)′ = u′v + uv′." },
      { fr: "u = x² → u′ = 2x ; v = exp(x) → v′ = exp(x).", en: "u = x² → u′ = 2x ; v = exp(x) → v′ = exp(x)." },
      { fr: "f′(x) = 2x·exp(x) + x²·exp(x).", en: "f′(x) = 2x·exp(x) + x²·exp(x)." },
    ],
    commonMistakes: [
      {
        answer: "2*x*exp(x)",
        category: "chain-rule",
        message: {
          fr: "Règle du produit incomplète : il manque le terme x²·exp(x).",
          en: "Incomplete product rule: the term x²·exp(x) is missing.",
        },
      },
      {
        answer: "x^2*exp(x)",
        category: "chain-rule",
        message: {
          fr: "Il manque le terme 2x·exp(x) issu de la dérivée de x².",
          en: "The term 2x·exp(x) from differentiating x² is missing.",
        },
      },
    ],
  },
  {
    id: "derivation-02",
    chapter: "derivation",
    index: 2,
    difficulty: "moyen",
    topic: { fr: "Dérivation composée", en: "Chain rule" },
    prompt: { fr: "f(x) = (3x + 1)^4. Donner f′(x).", en: "f(x) = (3x + 1)^4. Find f′(x)." },
    answer: "12*(3*x + 1)^3",
    answerDisplay: "12(3x + 1)³",
    hints: [
      { fr: "Utilisez (uⁿ)′ = n·u′·uⁿ⁻¹.", en: "Use (uⁿ)′ = n·u′·uⁿ⁻¹." },
      { fr: "u = 3x + 1, donc u′ = 3.", en: "u = 3x + 1, so u′ = 3." },
      { fr: "f′(x) = 4 × 3 × (3x + 1)³.", en: "f′(x) = 4 × 3 × (3x + 1)³." },
    ],
    commonMistakes: [
      {
        answer: "4*(3*x + 1)^3",
        category: "chain-rule",
        message: {
          fr: "Facteur 3 oublié : il faut multiplier par la dérivée de l'intérieur, u′ = 3.",
          en: "Missing factor 3: multiply by the derivative of the inside, u′ = 3.",
        },
      },
    ],
  },
  {
    id: "derivation-03",
    chapter: "derivation",
    index: 3,
    difficulty: "moyen",
    topic: { fr: "Dérivée de ln", en: "Derivative of ln" },
    prompt: { fr: "f(x) = ln(x² + 1). Donner f′(x).", en: "f(x) = ln(x² + 1). Find f′(x)." },
    answer: "2*x/(x^2 + 1)",
    answerDisplay: "2x / (x² + 1)",
    hints: [
      { fr: "(ln u)′ = u′/u.", en: "(ln u)′ = u′/u." },
      { fr: "u = x² + 1, donc u′ = 2x.", en: "u = x² + 1, so u′ = 2x." },
      { fr: "f′(x) = 2x / (x² + 1).", en: "f′(x) = 2x / (x² + 1)." },
    ],
    commonMistakes: [
      {
        answer: "1/(x^2 + 1)",
        category: "chain-rule",
        message: {
          fr: "Il manque u′ = 2x au numérateur (dérivation composée).",
          en: "The numerator is missing u′ = 2x (chain rule).",
        },
      },
      {
        answer: "2*x/(log(x^2 + 1))",
        category: "method",
        message: {
          fr: "Attention : (ln u)′ = u′/u, pas u′/ln(u).",
          en: "Careful: (ln u)′ = u′/u, not u′/ln(u).",
        },
      },
    ],
  },
  {
    id: "derivation-04",
    chapter: "derivation",
    index: 4,
    difficulty: "facile",
    topic: { fr: "Dérivée de sin", en: "Derivative of sin" },
    prompt: { fr: "f(x) = sin(2x). Donner f′(x).", en: "f(x) = sin(2x). Find f′(x)." },
    answer: "2*cos(2*x)",
    answerDisplay: "2cos(2x)",
    hints: [
      { fr: "(sin u)′ = u′·cos(u).", en: "(sin u)′ = u′·cos(u)." },
      { fr: "u = 2x, donc u′ = 2.", en: "u = 2x, so u′ = 2." },
      { fr: "f′(x) = 2cos(2x).", en: "f′(x) = 2cos(2x)." },
    ],
    commonMistakes: [
      {
        answer: "cos(2*x)",
        category: "chain-rule",
        message: {
          fr: "Facteur 2 oublié : multipliez par u′ = 2.",
          en: "Missing factor 2: multiply by u′ = 2.",
        },
      },
      {
        answer: "-2*cos(2*x)",
        category: "sign",
        message: {
          fr: "La dérivée de sin est +cos, pas −cos.",
          en: "The derivative of sin is +cos, not −cos.",
        },
      },
    ],
  },

  // 04 — Étude de fonctions
  {
    id: "etude-01",
    chapter: "etude-fonctions",
    index: 1,
    difficulty: "moyen",
    topic: { fr: "Extremum local", en: "Local extremum" },
    prompt: { fr: "f(x) = x³ − 3x. Abscisse du minimum local (x > 0) ?", en: "f(x) = x³ − 3x. x-coordinate of the local minimum (x > 0)?" },
    answer: "1",
    answerDisplay: "x = 1",
    hints: [
      { fr: "Calculez f′(x) et annulez-la.", en: "Compute f′(x) and set it to zero." },
      { fr: "f′(x) = 3x² − 3 = 3(x − 1)(x + 1).", en: "f′(x) = 3x² − 3 = 3(x − 1)(x + 1)." },
      { fr: "f′ s'annule en −1 et 1 ; en x = 1, f′ change de − vers +.", en: "f′ is zero at −1 and 1; at x = 1, f′ changes from − to +." },
    ],
    commonMistakes: [
      {
        answer: "-1",
        category: "sign",
        message: {
          fr: "x = −1 est le maximum local ; le minimum est en x = 1.",
          en: "x = −1 is the local maximum; the minimum is at x = 1.",
        },
      },
      {
        answer: "3",
        category: "factor",
        message: {
          fr: "On cherche l'abscisse où f′(x) = 0, pas la valeur du coefficient 3.",
          en: "We want where f′(x) = 0, not the coefficient 3.",
        },
      },
    ],
  },
  {
    id: "etude-02",
    chapter: "etude-fonctions",
    index: 2,
    difficulty: "facile",
    topic: { fr: "Sommet d'une parabole", en: "Parabola vertex" },
    prompt: { fr: "f(x) = x² − 4x + 3. Abscisse du sommet ?", en: "f(x) = x² − 4x + 3. x-coordinate of the vertex?" },
    answer: "2",
    answerDisplay: "x = 2",
    hints: [
      { fr: "Le sommet vérifie f′(x) = 0.", en: "The vertex satisfies f′(x) = 0." },
      { fr: "f′(x) = 2x − 4.", en: "f′(x) = 2x − 4." },
      { fr: "2x − 4 = 0 donne x = 2.", en: "2x − 4 = 0 gives x = 2." },
    ],
    commonMistakes: [
      {
        answer: "-2",
        category: "sign",
        message: {
          fr: "Erreur de signe : 2x − 4 = 0 ⇒ 2x = 4 ⇒ x = 2.",
          en: "Sign error: 2x − 4 = 0 ⇒ 2x = 4 ⇒ x = 2.",
        },
      },
      {
        answer: "4",
        category: "factor",
        message: {
          fr: "Il faut diviser 4 par 2 : x = 2.",
          en: "Divide 4 by 2: x = 2.",
        },
      },
    ],
  },
  {
    id: "etude-03",
    chapter: "etude-fonctions",
    index: 3,
    difficulty: "facile",
    topic: { fr: "Point critique", en: "Critical point" },
    prompt: { fr: "f(x) = x³ − 3x + 1. Calculer f′(1).", en: "f(x) = x³ − 3x + 1. Compute f′(1)." },
    answer: "0",
    answerDisplay: "0",
    hints: [
      { fr: "Dérivez terme à terme.", en: "Differentiate term by term." },
      { fr: "f′(x) = 3x² − 3.", en: "f′(x) = 3x² − 3." },
      { fr: "f′(1) = 3 − 3 = 0.", en: "f′(1) = 3 − 3 = 0." },
    ],
    commonMistakes: [
      {
        answer: "3",
        category: "algebra",
        message: {
          fr: "N'oubliez pas la dérivée de −3x, qui vaut −3.",
          en: "Don't forget the derivative of −3x, which is −3.",
        },
      },
    ],
  },
  {
    id: "etude-04",
    chapter: "etude-fonctions",
    index: 4,
    difficulty: "moyen",
    topic: { fr: "Asymptote verticale", en: "Vertical asymptote" },
    prompt: { fr: "f(x) = (x − 2)/(x + 1). Abscisse de l'asymptote verticale ?", en: "f(x) = (x − 2)/(x + 1). x-coordinate of the vertical asymptote?" },
    answer: "-1",
    answerDisplay: "x = −1",
    hints: [
      { fr: "L'asymptote verticale correspond à un dénominateur nul.", en: "A vertical asymptote occurs where the denominator vanishes." },
      { fr: "Résolvez x + 1 = 0.", en: "Solve x + 1 = 0." },
      { fr: "x = −1 (et le numérateur n'est pas nul en −1).", en: "x = −1 (the numerator is non-zero there)." },
    ],
    commonMistakes: [
      {
        answer: "1",
        category: "sign",
        message: {
          fr: "x + 1 = 0 donne x = −1, pas +1.",
          en: "x + 1 = 0 gives x = −1, not +1.",
        },
      },
      {
        answer: "2",
        category: "method",
        message: {
          fr: "x = 2 annule le numérateur (racine), pas le dénominateur.",
          en: "x = 2 zeroes the numerator (a root), not the denominator.",
        },
      },
    ],
  },

  // 05 — Suites numériques
  {
    id: "suites-01",
    chapter: "suites-numeriques",
    index: 1,
    difficulty: "facile",
    topic: { fr: "Suite arithmétique", en: "Arithmetic sequence" },
    prompt: { fr: "u₀ = 2, uₙ₊₁ = uₙ + 3. Calculer u₅.", en: "u₀ = 2, uₙ₊₁ = uₙ + 3. Compute u₅." },
    answer: "17",
    answerDisplay: "17",
    hints: [
      { fr: "Chaque pas ajoute 3.", en: "Each step adds 3." },
      { fr: "uₙ = u₀ + 3n.", en: "uₙ = u₀ + 3n." },
      { fr: "u₅ = 2 + 3 × 5 = 17.", en: "u₅ = 2 + 3 × 5 = 17." },
    ],
    commonMistakes: [
      {
        answer: "15",
        category: "factor",
        message: {
          fr: "3 × 5 = 15 est l'incrément ; n'oubliez pas d'ajouter u₀ = 2.",
          en: "3 × 5 = 15 is the increment; add u₀ = 2.",
        },
      },
    ],
  },
  {
    id: "suites-02",
    chapter: "suites-numeriques",
    index: 2,
    difficulty: "moyen",
    topic: { fr: "Suite géométrique", en: "Geometric sequence" },
    prompt: { fr: "u₀ = 3, uₙ₊₁ = 2uₙ. Calculer u₄.", en: "u₀ = 3, uₙ₊₁ = 2uₙ. Compute u₄." },
    answer: "48",
    answerDisplay: "48",
    hints: [
      { fr: "Chaque pas multiplie par 2.", en: "Each step multiplies by 2." },
      { fr: "uₙ = u₀ × 2ⁿ.", en: "uₙ = u₀ × 2ⁿ." },
      { fr: "u₄ = 3 × 2⁴ = 3 × 16.", en: "u₄ = 3 × 2⁴ = 3 × 16." },
    ],
    commonMistakes: [
      {
        answer: "24",
        category: "factor",
        message: {
          fr: "24 = u₃, pas u₄ : attention à l'indice de départ u₀.",
          en: "24 = u₃, not u₄: watch the starting index u₀.",
        },
      },
      {
        answer: "11",
        category: "method",
        message: {
          fr: "La récurrence est multiplicative (×2), pas additive (+2).",
          en: "The recurrence is multiplicative (×2), not additive (+2).",
        },
      },
    ],
  },
  {
    id: "suites-03",
    chapter: "suites-numeriques",
    index: 3,
    difficulty: "moyen",
    topic: { fr: "Différence de termes", en: "Difference of terms" },
    prompt: { fr: "uₙ = n² + n. Calculer u₁₀ − u₉.", en: "uₙ = n² + n. Compute u₁₀ − u₉." },
    answer: "20",
    answerDisplay: "20",
    hints: [
      { fr: "Calculez u₁₀ et u₉ séparément.", en: "Compute u₁₀ and u₉ separately." },
      { fr: "u₁₀ = 110 et u₉ = 90.", en: "u₁₀ = 110 and u₉ = 90." },
      { fr: "Ou : uₙ − uₙ₋₁ = 2n.", en: "Or: uₙ − uₙ₋₁ = 2n." },
    ],
    commonMistakes: [
      {
        answer: "19",
        category: "algebra",
        message: {
          fr: "Vérifiez u₁₀ = 100 + 10 = 110 et u₉ = 81 + 9 = 90.",
          en: "Check u₁₀ = 100 + 10 = 110 and u₉ = 81 + 9 = 90.",
        },
      },
      {
        answer: "21",
        category: "sign",
        message: {
          fr: "u₁₀ − u₉ = 110 − 90 = 20 (pas 21).",
          en: "u₁₀ − u₉ = 110 − 90 = 20 (not 21).",
        },
      },
    ],
  },
  {
    id: "suites-04",
    chapter: "suites-numeriques",
    index: 4,
    difficulty: "facile",
    topic: { fr: "Limite de suite", en: "Limit of a sequence" },
    prompt: { fr: "uₙ = 1/(n + 1). Quelle est la limite de uₙ ?", en: "uₙ = 1/(n + 1). What is the limit of uₙ?" },
    answer: "0",
    answerDisplay: "0",
    hints: [
      { fr: "Observez le dénominateur quand n → ∞.", en: "Look at the denominator as n → ∞." },
      { fr: "n + 1 → +∞.", en: "n + 1 → +∞." },
      { fr: "1 / (grande valeur) → 0.", en: "1 / (large value) → 0." },
    ],
    commonMistakes: [
      {
        answer: "1",
        category: "method",
        message: {
          fr: "Le numérateur est constant (1), c'est le dénominateur qui croît : la limite est 0.",
          en: "The numerator is constant (1) while the denominator grows: the limit is 0.",
        },
      },
    ],
  },

  // 06 — Intégration
  {
    id: "integration-01",
    chapter: "integration",
    index: 1,
    difficulty: "facile",
    topic: { fr: "Intégrale définie", en: "Definite integral" },
    prompt: { fr: "Calculer ∫(0→1) 2x dx", en: "Compute ∫(0→1) 2x dx" },
    answer: "1",
    answerDisplay: "1",
    hints: [
      { fr: "Une primitive de 2x est x².", en: "An antiderivative of 2x is x²." },
      { fr: "Évaluez [x²] entre 0 et 1.", en: "Evaluate [x²] from 0 to 1." },
      { fr: "1² − 0² = 1.", en: "1² − 0² = 1." },
    ],
    commonMistakes: [
      {
        answer: "2",
        category: "factor",
        message: {
          fr: "La primitive de 2x est x², pas 2x² : on divise par l'exposant 2.",
          en: "The antiderivative of 2x is x², not 2x²: divide by exponent 2.",
        },
      },
      {
        answer: "0",
        category: "method",
        message: {
          fr: "N'oubliez pas d'évaluer la primitive aux deux bornes : F(1) − F(0).",
          en: "Evaluate the antiderivative at both bounds: F(1) − F(0).",
        },
      },
    ],
  },
  {
    id: "integration-02",
    chapter: "integration",
    index: 2,
    difficulty: "moyen",
    topic: { fr: "Primitive", en: "Antiderivative" },
    prompt: { fr: "Donner une primitive de x² (avec constante C).", en: "Find an antiderivative of x² (include constant C)." },
    answer: "x^3/3 + C",
    answerDisplay: "x³/3 + C",
    requiresConstant: true,
    hints: [
      { fr: "Augmentez l'exposant de 1 et divisez par le nouvel exposant.", en: "Increase the exponent by 1 and divide by the new exponent." },
      { fr: "∫ xⁿ dx = xⁿ⁺¹/(n + 1) + C.", en: "∫ xⁿ dx = xⁿ⁺¹/(n + 1) + C." },
      { fr: "Une primitive est x³/3 + C.", en: "An antiderivative is x³/3 + C." },
    ],
    commonMistakes: [
      {
        answer: "x^3/3",
        category: "constant",
        message: {
          fr: "La forme est correcte, mais il manque la constante d'intégration + C.",
          en: "The form is right, but the integration constant + C is missing.",
        },
      },
      {
        answer: "x^3",
        category: "factor",
        message: {
          fr: "Il faut diviser par le nouvel exposant 3 : x³/3 + C.",
          en: "Divide by the new exponent 3: x³/3 + C.",
        },
      },
    ],
  },
  {
    id: "integration-03",
    chapter: "integration",
    index: 3,
    difficulty: "facile",
    topic: { fr: "Intégrale de sin", en: "Integral of sin" },
    prompt: { fr: "Calculer ∫(0→π) sin(x) dx", en: "Compute ∫(0→π) sin(x) dx" },
    answer: "2",
    answerDisplay: "2",
    hints: [
      { fr: "Une primitive de sin(x) est −cos(x).", en: "An antiderivative of sin(x) is −cos(x)." },
      { fr: "Évaluez [−cos(x)] entre 0 et π.", en: "Evaluate [−cos(x)] from 0 to π." },
      { fr: "−cos(π) + cos(0) = 1 + 1 = 2.", en: "−cos(π) + cos(0) = 1 + 1 = 2." },
    ],
    commonMistakes: [
      {
        answer: "0",
        category: "sign",
        message: {
          fr: "sin(x) est positif sur [0, π] : l'aire ne peut pas être nulle.",
          en: "sin(x) is positive on [0, π]: the area cannot be zero.",
        },
      },
      {
        answer: "-2",
        category: "sign",
        message: {
          fr: "La primitive est −cos(x) : −cos(π) − (−cos(0)) = 1 + 1 = 2.",
          en: "The antiderivative is −cos(x): −cos(π) − (−cos(0)) = 1 + 1 = 2.",
        },
      },
    ],
  },
  {
    id: "integration-04",
    chapter: "integration",
    index: 4,
    difficulty: "moyen",
    topic: { fr: "Intégrale de 1/x", en: "Integral of 1/x" },
    prompt: { fr: "Calculer ∫(1→e) 1/x dx", en: "Compute ∫(1→e) 1/x dx" },
    answer: "1",
    answerDisplay: "1",
    hints: [
      { fr: "Une primitive de 1/x est ln(x) sur ]0, +∞[.", en: "An antiderivative of 1/x is ln(x) on (0, +∞)." },
      { fr: "Évaluez [ln(x)] entre 1 et e.", en: "Evaluate [ln(x)] from 1 to e." },
      { fr: "ln(e) − ln(1) = 1 − 0 = 1.", en: "ln(e) − ln(1) = 1 − 0 = 1." },
    ],
    commonMistakes: [
      {
        answer: "e",
        category: "method",
        message: {
          fr: "La primitive est ln(x), pas 1/x : ln(e) − ln(1) = 1.",
          en: "The antiderivative is ln(x), not 1/x: ln(e) − ln(1) = 1.",
        },
      },
      {
        answer: "0",
        category: "domain",
        message: {
          fr: "1/x est strictement positif sur [1, e], donc l'intégrale est > 0.",
          en: "1/x is strictly positive on [1, e], so the integral is > 0.",
        },
      },
    ],
  },
];

export const EXERCISE_BY_ID: Record<string, Exercise> = Object.fromEntries(
  EXERCISES.map((exercise) => [exercise.id, exercise]),
);

export function getChapterExercises(slug: ChapterSlug): Exercise[] {
  return EXERCISES.filter((exercise) => exercise.chapter === slug);
}
