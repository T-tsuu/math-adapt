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
      { fr: "3/4 + 5/6 = 9/12 + 10/12 = 19/12.", en: "3/4 + 5/6 = 9/12 + 10/12 = 19/12." },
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
      { fr: "2x = 14, donc x = 7.", en: "2x = 14, so x = 7." },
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
      { fr: "[1, 5] ∩ [3, 7] = [3, 5].", en: "[1, 5] ∩ [3, 7] = [3, 5]." },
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
      { fr: "|−7| + 2³ = 7 + 8 = 15.", en: "|−7| + 2³ = 7 + 8 = 15." },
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
      { fr: "(2 + 1/x²) / (1 − 3/x²) → 2/1 = 2.", en: "(2 + 1/x²) / (1 − 3/x²) → 2/1 = 2." },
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
      { fr: "exp(x) = 1 + x + o(x), donc (exp(x) − 1)/x → 1.", en: "exp(x) = 1 + x + o(x), so (exp(x) − 1)/x → 1." },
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
      { fr: "(x² − 1)/(x − 1) = x + 1 → 2.", en: "(x² − 1)/(x − 1) = x + 1 → 2." },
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
      { fr: "f′(x) = 4 × 3 × (3x + 1)³ = 12(3x + 1)³.", en: "f′(x) = 4 × 3 × (3x + 1)³ = 12(3x + 1)³." },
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
      { fr: "f′ s'annule en −1 et 1 ; en x = 1, f′ change de − vers + : le minimum local est en x = 1.", en: "f′ is zero at −1 and 1; at x = 1, f′ changes from − to +: the local minimum is at x = 1." },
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
      { fr: "L'asymptote verticale est x = −1.", en: "The vertical asymptote is x = −1." },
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
      { fr: "u₄ = 3 × 2⁴ = 3 × 16 = 48.", en: "u₄ = 3 × 2⁴ = 3 × 16 = 48." },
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
      { fr: "u₁₀ − u₉ = 110 − 90 = 20.", en: "u₁₀ − u₉ = 110 − 90 = 20." },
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
      { fr: "lim uₙ = 0.", en: "lim uₙ = 0." },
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

  // ---------- Advanced exercises (docs/exercises.md + jury-level additions) ----------

  // 01 — Réels & ensembles (advanced)
  {
    id: "reels-05",
    chapter: "reels-ensembles",
    index: 5,
    difficulty: "moyen",
    topic: { fr: "Équation du second degré", en: "Quadratic equation" },
    prompt: {
      fr: "Résoudre dans $\\mathbb{R}$ : $$x^2 - 5x + 6 = 0$$ (réponse : $[a, b]$ avec $a \\leq b$).",
      en: "Solve over $\\mathbb{R}$: $$x^2 - 5x + 6 = 0$$ (answer: $[a, b]$ with $a \\leq b$).",
    },
    answer: "[2, 3]",
    answerDisplay: "[2, 3]",
    hints: [
      { fr: "Cherchez deux nombres dont la somme vaut $5$ et le produit $6$.", en: "Find two numbers with sum $5$ and product $6$." },
      { fr: "Le discriminant est $\\Delta = 25 - 24 = 1$.", en: "The discriminant is $\\Delta = 25 - 24 = 1$." },
      { fr: "$x = \\dfrac{5 \\pm 1}{2}$, donc $x = 2$ ou $x = 3$ : $[2, 3]$.", en: "$x = \\dfrac{5 \\pm 1}{2}$, so $x = 2$ or $x = 3$: $[2, 3]$." },
    ],
    commonMistakes: [
      {
        answer: "[-2, -3]",
        category: "sign",
        message: {
          fr: "Vérifiez les signes : la somme des racines vaut $+5$, pas $-5$.",
          en: "Check the signs: the sum of roots is $+5$, not $-5$.",
        },
      },
      {
        answer: "[1, 6]",
        category: "factor",
        message: {
          fr: "$1 \\times 6 = 6$ mais $1 + 6 = 7 \\neq 5$. Factorisez $x^2 - 5x + 6$.",
          en: "$1 \\times 6 = 6$ but $1 + 6 = 7 \\neq 5$. Factor $x^2 - 5x + 6$.",
        },
      },
    ],
  },
  {
    id: "reels-06",
    chapter: "reels-ensembles",
    index: 6,
    difficulty: "difficile",
    kind: "proof",
    topic: { fr: "Inégalités & partie entière", en: "Inequalities & floor function" },
    prompt: {
      fr: "**Démontrer** pour tous $x, y \\in \\mathbb{R}$ : $$|x| + |y| \\leq |x+y| + |x-y|,$$ puis pour $[x] = \\lfloor x \\rfloor$ : $$[x] + [y] \\leq [x+y] \\leq [x] + [y] + 1.$$ Validez d'abord les étapes clés ci-dessous.",
      en: "**Prove** for all $x, y \\in \\mathbb{R}$: $$|x| + |y| \\leq |x+y| + |x-y|,$$ then for $[x] = \\lfloor x \\rfloor$: $$[x] + [y] \\leq [x+y] \\leq [x] + [y] + 1.$$ Validate the key steps below first.",
    },
    answer: "2*max(abs(x), abs(y))",
    answerDisplay: "2\\max(|x|,|y|)",
    hints: [
      { fr: "Utilisez l'identité $|x+y| + |x-y| = 2\\max(|x|,|y|)$.", en: "Use the identity $|x+y| + |x-y| = 2\\max(|x|,|y|)$." },
      { fr: "Écrivez $[x] = x - \\{x\\}$ avec $0 \\leq \\{x\\} < 1$.", en: "Write $[x] = x - \\{x\\}$ with $0 \\leq \\{x\\} < 1$." },
      { fr: "Solution : $|x|+|y| \\leq |x+y|+|x-y|$ et $[x]+[y] \\leq [x+y] \\leq [x]+[y]+1$.", en: "Solution: $|x|+|y| \\leq |x+y|+|x-y|$ and $[x]+[y] \\leq [x+y] \\leq [x]+[y]+1$." },
    ],
    proofSketch: {
      fr: "Par homogénéité, on suppose $|x| \\geq |y|$ : alors $x+y$ et $x-y$ ont le signe de $x$, donc $|x+y|+|x-y| = 2|x| \\geq |x|+|y|$. Pour la partie entière, poser $x=[x]+\\{x\\}$, $y=[y]+\\{y\\}$ avec $0\\leq\\{x\\},\\{y\\}<1$ : $[x+y]=[x]+[y]+[\\{x\\}+\\{y\\}]$, et $[\\{x\\}+\\{y\\}]\\in\\{0,1\\}$.",
      en: "By homogeneity assume $|x| \\geq |y|$: then $x+y$ and $x-y$ share the sign of $x$, so $|x+y|+|x-y| = 2|x| \\geq |x|+|y|$. For the floor, write $x=[x]+\\{x\\}$, $y=[y]+\\{y\\}$ with $0\\leq\\{x\\},\\{y\\}<1$: $[x+y]=[x]+[y]+[\\{x\\}+\\{y\\}]$, and $[\\{x\\}+\\{y\\}]\\in\\{0,1\\}$.",
    },
    checkpoints: [
      {
        id: "reels-06-c1",
        prompt: { fr: "Étape 1 : $|x+y| + |x-y| = ?$", en: "Step 1: $|x+y| + |x-y| = ?$" },
        answer: "2*max(abs(x), abs(y))",
        answerDisplay: "2\\max(|x|,|y|)",
        commonMistakes: [
          {
            answer: "abs(x) + abs(y)",
            category: "method",
            message: {
              fr: "C'est l'inégalité à démontrer, pas l'identité. Testez $x=2, y=1$ : $|3|+|1| = 4 = 2\\max(2,1)$.",
              en: "That's the inequality to prove, not the identity. Try $x=2, y=1$: $|3|+|1| = 4 = 2\\max(2,1)$.",
            },
          },
        ],
      },
      {
        id: "reels-06-c2",
        prompt: { fr: "Étape 2 : exprimer $|x|+|y|$ à l'aide de $\\max$ et $\\min$.", en: "Step 2: express $|x|+|y|$ using $\\max$ and $\\min$." },
        answer: "max(abs(x), abs(y)) + min(abs(x), abs(y))",
        answerDisplay: "\\max(|x|,|y|)+\\min(|x|,|y|)",
      },
      {
        id: "reels-06-c3",
        prompt: { fr: "Étape 3 : quelle est la valeur maximale de $[x+y]-[x]-[y]$ ?", en: "Step 3: what is the largest value of $[x+y]-[x]-[y]$?" },
        answer: "1",
        answerDisplay: "1",
      },
    ],
  },
  {
    id: "reels-07",
    chapter: "reels-ensembles",
    index: 7,
    difficulty: "difficile",
    kind: "proof",
    topic: { fr: "Rationalité, radicaux, sommes", en: "Rationality, radicals, sums" },
    prompt: {
      fr: "**Démontrer** que $\\sqrt{2} \\notin \\mathbb{Q}$ et que $0.336433643364\\cdots \\in \\mathbb{Q}$. Pour $a \\geq 1$, simplifier $$\\sqrt{a + 2\\sqrt{a-1}} + \\sqrt{a - 2\\sqrt{a-1}},$$ puis évaluer $\\displaystyle\\sum_{k=0}^{n}\\binom{n}{k}$ et $\\displaystyle\\prod_{k=1}^{n}\\left(1+\\frac{1}{k}\\right)$.",
      en: "**Prove** $\\sqrt{2} \\notin \\mathbb{Q}$ and $0.336433643364\\cdots \\in \\mathbb{Q}$. For $a \\geq 1$, simplify $$\\sqrt{a + 2\\sqrt{a-1}} + \\sqrt{a - 2\\sqrt{a-1}},$$ then evaluate $\\displaystyle\\sum_{k=0}^{n}\\binom{n}{k}$ and $\\displaystyle\\prod_{k=1}^{n}\\left(1+\\frac{1}{k}\\right)$.",
    },
    answer: "2",
    answerDisplay: "2 \\text{ si } 1 \\leq a \\leq 2",
    hints: [
      { fr: "Posez $t = \\sqrt{a-1} \\geq 0$, donc $a = t^2 + 1$.", en: "Let $t = \\sqrt{a-1} \\geq 0$, so $a = t^2 + 1$." },
      { fr: "L'expression devient $\\sqrt{(t+1)^2} + \\sqrt{(t-1)^2} = |t+1| + |t-1|$.", en: "The expression becomes $\\sqrt{(t+1)^2} + \\sqrt{(t-1)^2} = |t+1| + |t-1|$." },
      { fr: "Solution : $2$ si $1\\leq a\\leq 2$, $2\\sqrt{a-1}$ si $a\\geq 2$ ; $A = 2^n$, $B = n+1$.", en: "Solution: $2$ if $1\\leq a\\leq 2$, $2\\sqrt{a-1}$ if $a\\geq 2$; $A = 2^n$, $B = n+1$." },
    ],
    proofSketch: {
      fr: "Si $\\sqrt{2}=p/q$ irréductible, alors $p^2=2q^2$, donc $p$ est pair, $p=2r$, puis $q^2=2r^2$ : $q$ est aussi pair, contradiction. Le nombre $0.3364\\ldots$ est périodique de période $3364$, donc $3364/9999$. Avec $t=\\sqrt{a-1}$, on obtient $|t+1|+|t-1|$ : vaut $2$ si $t\\leq1$ ($a\\leq2$) et $2t=2\\sqrt{a-1}$ si $a\\geq2$. Enfin $\\sum\\binom{n}{k}=(1+1)^n=2^n$ et $\\prod(1+1/k)=n+1$ par télescopage.",
      en: "If $\\sqrt{2}=p/q$ in lowest terms, $p^2=2q^2$ forces $p=2r$, then $q^2=2r^2$ forces $q$ even — contradiction. $0.3364\\ldots$ has period $3364$, hence equals $3364/9999$. With $t=\\sqrt{a-1}$ we get $|t+1|+|t-1|$: equals $2$ for $t\\leq1$ ($a\\leq2$) and $2t=2\\sqrt{a-1}$ for $a\\geq2$. Finally $\\sum\\binom{n}{k}=(1+1)^n=2^n$ and $\\prod(1+1/k)=n+1$ by telescoping.",
    },
    checkpoints: [
      {
        id: "reels-07-c1",
        prompt: { fr: "Pour $1 \\leq a \\leq 2$, l'expression vaut :", en: "For $1 \\leq a \\leq 2$, the expression equals:" },
        answer: "2",
        answerDisplay: "2",
      },
      {
        id: "reels-07-c2",
        prompt: { fr: "Pour $a \\geq 2$, l'expression vaut :", en: "For $a \\geq 2$, the expression equals:" },
        answer: "2*sqrt(a - 1)",
        answerDisplay: "2\\sqrt{a-1}",
        commonMistakes: [
          {
            answer: "2",
            category: "domain",
            message: {
              fr: "Attention au valeur absolue $|t-1|$ : pour $a>2$ ($t>1$), $|t-1| = t-1 \\neq 1-t$.",
              en: "Watch the absolute value $|t-1|$: for $a>2$ ($t>1$), $|t-1| = t-1 \\neq 1-t$.",
            },
          },
        ],
      },
      {
        id: "reels-07-c3",
        prompt: { fr: "$A = \\displaystyle\\sum_{k=0}^{n}\\binom{n}{k} = ?$", en: "$A = \\displaystyle\\sum_{k=0}^{n}\\binom{n}{k} = ?$" },
        answer: "2^n",
        answerDisplay: "2^n",
      },
      {
        id: "reels-07-c4",
        prompt: { fr: "$B = \\displaystyle\\prod_{k=1}^{n}\\left(1+\\frac{1}{k}\\right) = ?$", en: "$B = \\displaystyle\\prod_{k=1}^{n}\\left(1+\\frac{1}{k}\\right) = ?$" },
        answer: "n + 1",
        answerDisplay: "n+1",
      },
    ],
  },
  {
    id: "reels-08",
    chapter: "reels-ensembles",
    index: 8,
    difficulty: "difficile",
    kind: "proof",
    topic: { fr: "Bornes, sup et inf", en: "Bounds, sup and inf" },
    prompt: {
      fr: "Pour $A = \\{x \\in \\mathbb{R} : x^2 < 2\\}$ et $C = \\left\\{1-\\dfrac{1}{n} : n \\in \\mathbb{N}^*\\right\\}$, déterminer $\\operatorname{Maj}(A)$, $\\operatorname{Min}(A)$, $\\sup$, $\\inf$, $\\min$ et $\\max$ (détailler l'existence des extréma).",
      en: "For $A = \\{x \\in \\mathbb{R} : x^2 < 2\\}$ and $C = \\left\\{1-\\dfrac{1}{n} : n \\in \\mathbb{N}^*\\right\\}$, determine $\\operatorname{Maj}(A)$, $\\operatorname{Min}(A)$, $\\sup$, $\\inf$, $\\min$ and $\\max$ (discuss existence of extrema).",
    },
    answer: "sqrt(2)",
    answerDisplay: "\\sqrt{2}",
    hints: [
      { fr: "$x^2 < 2 \\iff -\\sqrt{2} < x < \\sqrt{2}$.", en: "$x^2 < 2 \\iff -\\sqrt{2} < x < \\sqrt{2}$." },
      { fr: "Les bornes de $A$ ne sont pas dans $A$ : $\\sup A$ et $\\inf A$ ne sont pas atteints.", en: "The bounds of $A$ are not in $A$: $\\sup A$ and $\\inf A$ are not attained." },
      { fr: "Solution : $\\sup A=\\sqrt2$, $\\inf A=-\\sqrt2$ (non atteints) ; $\\sup C=1$, $\\inf C=\\min C=0$, $\\max C$ n'existe pas.", en: "Solution: $\\sup A=\\sqrt2$, $\\inf A=-\\sqrt2$ (not attained); $\\sup C=1$, $\\inf C=\\min C=0$, no $\\max C$." },
    ],
    proofSketch: {
      fr: "$A =]-\\sqrt{2},\\sqrt{2}[$, donc $\\operatorname{Maj}(A)=[\\sqrt{2},+\\infty[$, $\\operatorname{Min}(A)=]-\\infty,-\\sqrt{2}]$, $\\sup A=\\sqrt{2}$, $\\inf A=-\\sqrt{2}$, pas de $\\max$ ni de $\\min$. Pour $C$, $\\operatorname{Maj}(C)=[1,+\\infty[$, $\\operatorname{Min}(C)=]-\\infty,0]$, $\\sup C=1$, $\\inf C=0=\\min C$, pas de $\\max$.",
      en: "$A =]-\\sqrt{2},\\sqrt{2}[$, so $\\operatorname{Maj}(A)=[\\sqrt{2},+\\infty[$, $\\operatorname{Min}(A)=]-\\infty,-\\sqrt{2}]$, $\\sup A=\\sqrt{2}$, $\\inf A=-\\sqrt{2}$, no $\\max$ or $\\min$. For $C$, $\\operatorname{Maj}(C)=[1,+\\infty[$, $\\operatorname{Min}(C)=]-\\infty,0]$, $\\sup C=1$, $\\inf C=0=\\min C$, no $\\max$.",
    },
    checkpoints: [
      { id: "reels-08-c1", prompt: { fr: "$\\sup A = ?$", en: "$\\sup A = ?$" }, answer: "sqrt(2)", answerDisplay: "\\sqrt{2}" },
      { id: "reels-08-c2", prompt: { fr: "$\\inf A = ?$", en: "$\\inf A = ?$" }, answer: "-sqrt(2)", answerDisplay: "-\\sqrt{2}" },
      { id: "reels-08-c3", prompt: { fr: "$\\sup C = ?$", en: "$\\sup C = ?$" }, answer: "1", answerDisplay: "1" },
      { id: "reels-08-c4", prompt: { fr: "$\\min C = ?$", en: "$\\min C = ?$" }, answer: "0", answerDisplay: "0" },
    ],
  },
  {
    id: "reels-09",
    chapter: "reels-ensembles",
    index: 9,
    difficulty: "difficile",
    kind: "proof",
    topic: { fr: "Diamètre d'un borné", en: "Diameter of a bounded set" },
    prompt: {
      fr: "Soit $A \\subset \\mathbb{R}$ non vide et borné, et $B = \\{|x-y| : (x,y) \\in A^2\\}$. Montrer que $B$ est majoré et que $$\\sup B = \\sup A - \\inf A.$$",
      en: "Let $A \\subset \\mathbb{R}$ be nonempty and bounded, and $B = \\{|x-y| : (x,y) \\in A^2\\}$. Show $B$ is bounded above and $$\\sup B = \\sup A - \\inf A.$$",
    },
    answer: "sup(A) - inf(A)",
    answerDisplay: "\\sup A - \\inf A",
    hints: [
      { fr: "Pour tout $x,y\\in A$ : $x \\leq \\sup A$ et $y \\geq \\inf A$, donc $|x-y| \\leq \\sup A - \\inf A$.", en: "For all $x,y\\in A$: $x \\leq \\sup A$ and $y \\geq \\inf A$, so $|x-y| \\leq \\sup A - \\inf A$." },
      { fr: "Pour l'inégalité inverse, utilisez la caractérisation $\\varepsilon$ : choisissez $x$ près de $\\sup A$ et $y$ près de $\\inf A$.", en: "For the reverse inequality, use the $\\varepsilon$ characterization: pick $x$ near $\\sup A$ and $y$ near $\\inf A$." },
      { fr: "Solution : $\\sup B = \\sup A - \\inf A$ (pour $A=[-1,3]$, $\\sup B = 4$).", en: "Solution: $\\sup B = \\sup A - \\inf A$ (for $A=[-1,3]$, $\\sup B = 4$)." },
    ],
    proofSketch: {
      fr: "$\\inf A \\leq x,y \\leq \\sup A$ implique $|x-y| \\leq \\sup A - \\inf A$, donc $\\sup B \\leq \\sup A - \\inf A$. Réciproquement, pour $\\varepsilon>0$, il existe $x\\in A$ avec $x > \\sup A - \\varepsilon/2$ et $y\\in A$ avec $y < \\inf A + \\varepsilon/2$ : alors $x-y > \\sup A - \\inf A - \\varepsilon$, d'où $\\sup B \\geq \\sup A - \\inf A$.",
      en: "$\\inf A \\leq x,y \\leq \\sup A$ gives $|x-y| \\leq \\sup A - \\inf A$, so $\\sup B \\leq \\sup A - \\inf A$. Conversely, for $\\varepsilon>0$, choose $x\\in A$ with $x > \\sup A - \\varepsilon/2$ and $y\\in A$ with $y < \\inf A + \\varepsilon/2$: then $x-y > \\sup A - \\inf A - \\varepsilon$, hence $\\sup B \\geq \\sup A - \\inf A$.",
    },
    checkpoints: [
      {
        id: "reels-09-c1",
        kind: "text",
        prompt: { fr: "Étape clé : exprimer $\\sup B$ en fonction de $\\sup A$ et $\\inf A$.", en: "Key step: express $\\sup B$ in terms of $\\sup A$ and $\\inf A$." },
        answer: "sup A - inf A",
        answerDisplay: "\\sup A - \\inf A",
        aliases: ["sup(A)-inf(A)", "supA-infA", "sup(A) - inf(A)"],
      },
      { id: "reels-09-c2", prompt: { fr: "Vérification : pour $A=[-1,3]$, $\\sup B = ?$", en: "Check: for $A=[-1,3]$, $\\sup B = ?$" }, answer: "4", answerDisplay: "4" },
    ],
  },
  {
    id: "reels-10",
    chapter: "reels-ensembles",
    index: 10,
    difficulty: "difficile",
    kind: "proof",
    topic: { fr: "Sup, inf et opérations sur ensembles", en: "Sup, inf and set operations" },
    prompt: {
      fr: "Pour $A, B \\in \\mathcal{P}_B(\\mathbb{R})$ bornés non vides, démontrer : $\\sup(A\\cup B)=\\max(\\sup A,\\sup B)$, $\\sup(A+B)=\\sup A+\\sup B$ et $\\sup(-A)=-\\inf A$.",
      en: "For nonempty bounded $A, B \\in \\mathcal{P}_B(\\mathbb{R})$, prove: $\\sup(A\\cup B)=\\max(\\sup A,\\sup B)$, $\\sup(A+B)=\\sup A+\\sup B$ and $\\sup(-A)=-\\inf A$.",
    },
    answer: "5",
    answerDisplay: "\\sup A + \\sup B",
    hints: [
      { fr: "Procédez par double inclusion pour les majorants.", en: "Proceed by double inclusion on the sets of upper bounds." },
      { fr: "Pour $A+B$, utilisez $\\varepsilon$ : $x > \\sup A - \\varepsilon/2$ et $y > \\sup B - \\varepsilon/2$.", en: "For $A+B$, use $\\varepsilon$: $x > \\sup A - \\varepsilon/2$ and $y > \\sup B - \\varepsilon/2$." },
      { fr: "Solution : $\\sup(A\\cup B)=\\max(\\sup A,\\sup B)$, $\\sup(A+B)=\\sup A+\\sup B$, $\\sup(-A)=-\\inf A$.", en: "Solution: $\\sup(A\\cup B)=\\max(\\sup A,\\sup B)$, $\\sup(A+B)=\\sup A+\\sup B$, $\\sup(-A)=-\\inf A$." },
    ],
    proofSketch: {
      fr: "Une borne supérieure est le plus petit majorant. Pour $A\\cup B$, les majorants sont l'intersection des majorants de $A$ et $B$, d'où le max. Pour $A+B$, $x+y \\leq \\sup A + \\sup B$ donne $\\leq$, et l'approximation $\\varepsilon$ donne l'autre sens. Pour $-A$, $z\\in -A \\iff -z\\in A \\iff -z \\geq \\inf A \\iff z \\leq -\\inf A$.",
      en: "A supremum is the least upper bound. For $A\\cup B$, upper bounds are the intersection of those of $A$ and $B$, giving the max. For $A+B$, $x+y \\leq \\sup A + \\sup B$ gives $\\leq$, and $\\varepsilon$-approximation gives the reverse. For $-A$, $z\\in -A \\iff -z\\in A \\iff -z \\geq \\inf A \\iff z \\leq -\\inf A$.",
    },
    checkpoints: [
      { id: "reels-10-c1", prompt: { fr: "Avec $A=[0,2]$, $B=[1,3]$ : $\\sup(A\\cup B) = ?$", en: "With $A=[0,2]$, $B=[1,3]$: $\\sup(A\\cup B) = ?$" }, answer: "3", answerDisplay: "3" },
      { id: "reels-10-c2", prompt: { fr: "Avec les mêmes $A,B$ : $\\sup(A+B) = ?$", en: "With the same $A,B$: $\\sup(A+B) = ?$" }, answer: "5", answerDisplay: "5" },
      { id: "reels-10-c3", prompt: { fr: "Avec les mêmes $A,B$ : $\\inf(A+B) = ?$", en: "With the same $A,B$: $\\inf(A+B) = ?$" }, answer: "1", answerDisplay: "1" },
      { id: "reels-10-c4", prompt: { fr: "Avec $A=[0,2]$ : $\\sup(-A) = ?$", en: "With $A=[0,2]$: $\\sup(-A) = ?$" }, answer: "0", answerDisplay: "0" },
    ],
  },
  {
    id: "reels-11",
    chapter: "reels-ensembles",
    index: 11,
    difficulty: "difficile",
    topic: { fr: "Supremum dans $\\mathbb{Q}$", en: "Supremum in $\\mathbb{Q}$" },
    prompt: {
      fr: "Soit $A = \\{q \\in \\mathbb{Q} : q^2 < 2\\}$. Quel est $\\sup A$ dans $\\mathbb{R}$ ?",
      en: "Let $A = \\{q \\in \\mathbb{Q} : q^2 < 2\\}$. What is $\\sup A$ in $\\mathbb{R}$?",
    },
    answer: "sqrt(2)",
    answerDisplay: "\\sqrt{2}",
    hints: [
      { fr: "$A$ est la trace de $]-\\sqrt{2},\\sqrt{2}[$ sur $\\mathbb{Q}$.", en: "$A$ is the trace of $]-\\sqrt{2},\\sqrt{2}[$ on $\\mathbb{Q}$." },
      { fr: "$\\mathbb{Q}$ est dense dans $\\mathbb{R}$ : tout réel $r<\\sqrt{2}$ est dépassé par un rationnel de $A$.", en: "$\\mathbb{Q}$ is dense in $\\mathbb{R}$: any real $r<\\sqrt{2}$ is exceeded by a rational in $A$." },
      { fr: "Solution : $\\sup A = \\sqrt{2}$ (non atteint, car $\\sqrt2 \\notin \\mathbb{Q}$).", en: "Solution: $\\sup A = \\sqrt{2}$ (not attained, since $\\sqrt2 \\notin \\mathbb{Q}$)." },
    ],
    commonMistakes: [
      {
        answer: "2",
        category: "method",
        message: {
          fr: "$2$ est un majorant mais pas le plus petit : $\\sqrt{2} < 2$ est aussi un majorant.",
          en: "$2$ is an upper bound but not the least one: $\\sqrt{2} < 2$ is also an upper bound.",
        },
      },
      {
        answer: "1.41",
        category: "domain",
        message: {
          fr: "$1.41$ n'est pas un majorant : $1.414 \\in A$ et $1.414 > 1.41$.",
          en: "$1.41$ is not an upper bound: $1.414 \\in A$ and $1.414 > 1.41$.",
        },
      },
    ],
  },

  // 02 — Limites & continuité (advanced)
  {
    id: "limites-05",
    chapter: "limites-continuite",
    index: 5,
    difficulty: "difficile",
    topic: { fr: "Limite remarquable exponentielle", en: "Exponential standard limit" },
    prompt: {
      fr: "Calculer $$\\lim_{n \\to +\\infty} \\left(1 + \\frac{1}{n}\\right)^n.$$",
      en: "Compute $$\\lim_{n \\to +\\infty} \\left(1 + \\frac{1}{n}\\right)^n.$$",
    },
    answer: "e",
    answerDisplay: "e",
    hints: [
      { fr: "Prenez le logarithme : $n\\ln(1+1/n)$.", en: "Take the logarithm: $n\\ln(1+1/n)$." },
      { fr: "$\\ln(1+u) \\sim u$ quand $u \\to 0$, donc $n\\ln(1+1/n) \\to 1$.", en: "$\\ln(1+u) \\sim u$ as $u \\to 0$, so $n\\ln(1+1/n) \\to 1$." },
      { fr: "Solution : $\\lim_{n\\to+\\infty}(1+1/n)^n = e$.", en: "Solution: $\\lim_{n\\to+\\infty}(1+1/n)^n = e$." },
    ],
    commonMistakes: [
      {
        answer: "1",
        category: "method",
        message: {
          fr: "C'est une forme indéterminée $1^\\infty$ : on ne peut pas conclure en substituant.",
          en: "This is a $1^\\infty$ indeterminate form: direct substitution is invalid.",
        },
      },
    ],
  },
  {
    id: "limites-06",
    chapter: "limites-continuite",
    index: 6,
    difficulty: "difficile",
    topic: { fr: "Développement de Taylor", en: "Taylor expansion" },
    prompt: {
      fr: "Calculer $$\\lim_{x \\to 0} \\frac{\\tan x - \\sin x}{x^3}.$$",
      en: "Compute $$\\lim_{x \\to 0} \\frac{\\tan x - \\sin x}{x^3}.$$",
    },
    answer: "1/2",
    answerDisplay: "\\dfrac{1}{2}",
    hints: [
      { fr: "Factorisez : $\\tan x - \\sin x = \\sin x\\left(\\dfrac{1}{\\cos x} - 1\\right)$.", en: "Factor: $\\tan x - \\sin x = \\sin x\\left(\\dfrac{1}{\\cos x} - 1\\right)$." },
      { fr: "$\\dfrac{1-\\cos x}{\\cos x} \\sim \\dfrac{x^2}{2}$ et $\\sin x \\sim x$.", en: "$\\dfrac{1-\\cos x}{\\cos x} \\sim \\dfrac{x^2}{2}$ and $\\sin x \\sim x$." },
      { fr: "Solution : $\\lim_{x\\to0} \\dfrac{\\tan x - \\sin x}{x^3} = \\dfrac{1}{2}$.", en: "Solution: $\\lim_{x\\to0} \\dfrac{\\tan x - \\sin x}{x^3} = \\dfrac{1}{2}$." },
    ],
    commonMistakes: [
      {
        answer: "0",
        category: "method",
        message: {
          fr: "Les termes d'ordre 1 s'annulent : il faut aller au développement d'ordre 3.",
          en: "First-order terms cancel: expand to order 3.",
        },
      },
      {
        answer: "1",
        category: "factor",
        message: {
          fr: "Un facteur $1/2$ vient de $1-\\cos x \\sim x^2/2$.",
          en: "A factor $1/2$ comes from $1-\\cos x \\sim x^2/2$.",
        },
      },
    ],
  },

  // 03 — Dérivation (advanced)
  {
    id: "derivation-05",
    chapter: "derivation",
    index: 5,
    difficulty: "moyen",
    topic: { fr: "Dérivée d'un produit", en: "Product rule" },
    prompt: {
      fr: "Calculer $f'(x)$ pour $$f(x) = x^2 \\sin x.$$",
      en: "Compute $f'(x)$ for $$f(x) = x^2 \\sin x.$$",
    },
    answer: "2*x*sin(x) + x^2*cos(x)",
    answerDisplay: "2x\\sin x + x^2\\cos x",
    hints: [
      { fr: "Appliquez $(uv)' = u'v + uv'$.", en: "Apply $(uv)' = u'v + uv'$." },
      { fr: "$u=x^2 \\Rightarrow u'=2x$ ; $v=\\sin x \\Rightarrow v'=\\cos x$.", en: "$u=x^2 \\Rightarrow u'=2x$ ; $v=\\sin x \\Rightarrow v'=\\cos x$." },
      { fr: "Solution : $f'(x) = 2x\\sin x + x^2\\cos x$.", en: "Solution: $f'(x) = 2x\\sin x + x^2\\cos x$." },
    ],
    commonMistakes: [
      {
        answer: "2*x*cos(x)",
        category: "chain-rule",
        message: {
          fr: "On ne dérive pas chaque facteur séparément : il manque $2x\\sin x + x^2\\cos x$.",
          en: "Don't differentiate each factor separately: the product rule gives $2x\\sin x + x^2\\cos x$.",
        },
      },
    ],
  },
  {
    id: "derivation-06",
    chapter: "derivation",
    index: 6,
    difficulty: "difficile",
    topic: { fr: "Dérivation logarithmique", en: "Logarithmic differentiation" },
    prompt: {
      fr: "Pour $x>0$, calculer $f'(x)$ si $$f(x) = x^x.$$",
      en: "For $x>0$, compute $f'(x)$ if $$f(x) = x^x.$$",
    },
    answer: "x^x * (log(x) + 1)",
    answerDisplay: "x^x(\\ln x + 1)",
    hints: [
      { fr: "Écrivez $x^x = \\exp(x\\ln x)$.", en: "Write $x^x = \\exp(x\\ln x)$." },
      { fr: "Dérivez l'exposant : $(x\\ln x)' = \\ln x + 1$.", en: "Differentiate the exponent: $(x\\ln x)' = \\ln x + 1$." },
      { fr: "$f'(x) = x^x(\\ln x + 1)$.", en: "$f'(x) = x^x(\\ln x + 1)$." },
    ],
    commonMistakes: [
      {
        answer: "x * x^(x - 1)",
        category: "method",
        message: {
          fr: "La règle $x^n \\mapsto nx^{n-1}$ s'applique à un exposant constant, pas à $x^x$.",
          en: "The power rule applies to a constant exponent, not to $x^x$.",
        },
      },
      {
        answer: "x^x * log(x)",
        category: "chain-rule",
        message: {
          fr: "Il manque le terme $+1$ issu de la dérivée de $x\\ln x$.",
          en: "The $+1$ from differentiating $x\\ln x$ is missing.",
        },
      },
    ],
  },

  // 04 — Étude de fonctions (advanced)
  {
    id: "etude-05",
    chapter: "etude-fonctions",
    index: 5,
    difficulty: "difficile",
    topic: { fr: "Asymptote oblique", en: "Oblique asymptote" },
    prompt: {
      fr: "Déterminer l'asymptote oblique de $f(x) = \\dfrac{2x^2 + 1}{x - 1}$ en $+\\infty$ (réponse : $y = ax + b$, donc donner $ax+b$).",
      en: "Find the oblique asymptote of $f(x) = \\dfrac{2x^2 + 1}{x - 1}$ at $+\\infty$ (answer: $ax+b$).",
    },
    answer: "2*x + 2",
    answerDisplay: "2x + 2",
    hints: [
      { fr: "Effectuez la division euclidienne de $2x^2+1$ par $x-1$.", en: "Perform polynomial division of $2x^2+1$ by $x-1$." },
      { fr: "$2x^2+1 = (x-1)(2x+2) + 3$.", en: "$2x^2+1 = (x-1)(2x+2) + 3$." },
      { fr: "Solution : $f(x) = 2x+2+\\dfrac{3}{x-1}$, donc l'asymptote oblique est $y = 2x+2$.", en: "Solution: $f(x) = 2x+2+\\dfrac{3}{x-1}$, so the oblique asymptote is $y = 2x+2$." },
    ],
    commonMistakes: [
      {
        answer: "2*x",
        category: "algebra",
        message: {
          fr: "La pente est $2$, mais il manque le terme constant $b=2$.",
          en: "The slope is $2$, but the constant term $b=2$ is missing.",
        },
      },
      {
        answer: "2*x - 2",
        category: "sign",
        message: {
          fr: "Vérifiez la division : $(x-1)(2x+2)+3 = 2x^2+1$, pas $(x-1)(2x-2)$.",
          en: "Check the division: $(x-1)(2x+2)+3 = 2x^2+1$, not $(x-1)(2x-2)$.",
        },
      },
    ],
  },
  {
    id: "etude-06",
    chapter: "etude-fonctions",
    index: 6,
    difficulty: "difficile",
    topic: { fr: "Point d'inflexion", en: "Inflection point" },
    prompt: {
      fr: "Pour $f(x) = x e^{-x}$, quelle est l'abscisse du point d'inflexion ?",
      en: "For $f(x) = x e^{-x}$, what is the x-coordinate of the inflection point?",
    },
    answer: "2",
    answerDisplay: "x = 2",
    hints: [
      { fr: "Calculez $f''(x)$.", en: "Compute $f''(x)$." },
      { fr: "$f'(x) = (1-x)e^{-x}$ puis $f''(x) = (x-2)e^{-x}$.", en: "$f'(x) = (1-x)e^{-x}$, then $f''(x) = (x-2)e^{-x}$." },
      { fr: "Solution : $f''(x) = (x-2)e^{-x}$, donc le point d'inflexion est en $x = 2$.", en: "Solution: $f''(x) = (x-2)e^{-x}$, so the inflection point is at $x = 2$." },
    ],
    commonMistakes: [
      {
        answer: "1",
        category: "method",
        message: {
          fr: "$x=1$ annule $f'$ (maximum), pas $f''$ : l'inflexion est en $x=2$.",
          en: "$x=1$ zeroes $f'$ (maximum), not $f''$: the inflection is at $x=2$.",
        },
      },
    ],
  },

  // 05 — Suites numériques (advanced)
  {
    id: "suites-05",
    chapter: "suites-numeriques",
    index: 5,
    difficulty: "difficile",
    kind: "proof",
    topic: { fr: "Sup, inf et extréma de suites", en: "Sup, inf and extrema of sequences" },
    prompt: {
      fr: "Pour $A=\\left\\{\\dfrac{3n+1}{2n+1}: n\\in\\mathbb{N}\\right\\}$, $B=\\left\\{\\dfrac{1}{n}+\\dfrac{1}{n^2}: n\\in\\mathbb{N}^*\\right\\}$, $C=\\{e^{-n}:n\\in\\mathbb{N}\\}$ et $D=\\left\\{\\dfrac{1}{n^2}-2:n\\in\\mathbb{N}^*\\right\\}$, déterminer $\\sup$, $\\inf$, $\\max$ et $\\min$ (quand ils existent) en utilisant la caractérisation du supremum.",
      en: "For $A=\\left\\{\\dfrac{3n+1}{2n+1}: n\\in\\mathbb{N}\\right\\}$, $B=\\left\\{\\dfrac{1}{n}+\\dfrac{1}{n^2}: n\\in\\mathbb{N}^*\\right\\}$, $C=\\{e^{-n}:n\\in\\mathbb{N}\\}$ and $D=\\left\\{\\dfrac{1}{n^2}-2:n\\in\\mathbb{N}^*\\right\\}$, determine $\\sup$, $\\inf$, $\\max$ and $\\min$ (when they exist).",
    },
    answer: "3/2",
    answerDisplay: "\\sup A = \\dfrac{3}{2}",
    hints: [
      { fr: "Étudiez la monotonie de chaque suite ($u_{n+1}-u_n$).", en: "Study the monotonicity of each sequence ($u_{n+1}-u_n$)." },
      { fr: "$\\dfrac{3n+1}{2n+1} = \\dfrac{3}{2} - \\dfrac{1}{2(2n+1)}$ : la suite est croissante vers $3/2$.", en: "$\\dfrac{3n+1}{2n+1} = \\dfrac{3}{2} - \\dfrac{1}{2(2n+1)}$: the sequence increases to $3/2$." },
      { fr: "Solution : $\\sup A=\\frac32$, $\\inf A=\\min A=1$ ; $\\sup B=\\max B=2$, $\\inf B=0$ ; $\\sup C=\\max C=1$, $\\inf C=0$ ; $\\sup D=\\max D=-1$, $\\inf D=-2$ ; $\\max A$, $\\min B$, $\\min C$, $\\min D$ n'existent pas.", en: "Solution: $\\sup A=\\frac32$, $\\inf A=\\min A=1$; $\\sup B=\\max B=2$, $\\inf B=0$; $\\sup C=\\max C=1$, $\\inf C=0$; $\\sup D=\\max D=-1$, $\\inf D=-2$; $\\max A$, $\\min B$, $\\min C$, $\\min D$ do not exist." },
    ],
    proofSketch: {
      fr: "$A$ croît de $1$ (atteint en $n=0$) vers $3/2$ : $\\inf A=\\min A=1$, $\\sup A=3/2$, pas de max. $B$ décroît de $2$ (atteint en $n=1$) vers $0$ : $\\sup B=\\max B=2$, $\\inf B=0$, pas de min. $C$ décroît de $1$ (atteint en $n=0$) vers $0$ : $\\sup C=\\max C=1$, $\\inf C=0$, pas de min. $D$ décroît de $-1$ (atteint en $n=1$) vers $-2$ : $\\sup D=\\max D=-1$, $\\inf D=-2$, pas de min.",
      en: "$A$ increases from $1$ (at $n=0$) to $3/2$: $\\inf A=\\min A=1$, $\\sup A=3/2$, no max. $B$ decreases from $2$ (at $n=1$) to $0$: $\\sup B=\\max B=2$, $\\inf B=0$, no min. $C$ decreases from $1$ (at $n=0$) to $0$: $\\sup C=\\max C=1$, $\\inf C=0$, no min. $D$ decreases from $-1$ (at $n=1$) to $-2$: $\\sup D=\\max D=-1$, $\\inf D=-2$, no min.",
    },
    checkpoints: [
      { id: "suites-05-c1", prompt: { fr: "$\\sup A = ?$", en: "$\\sup A = ?$" }, answer: "3/2", answerDisplay: "\\dfrac{3}{2}" },
      { id: "suites-05-c2", prompt: { fr: "$\\sup B = ?$", en: "$\\sup B = ?$" }, answer: "2", answerDisplay: "2" },
      { id: "suites-05-c3", prompt: { fr: "$\\inf C = ?$", en: "$\\inf C = ?$" }, answer: "0", answerDisplay: "0" },
      { id: "suites-05-c4", prompt: { fr: "$\\inf D = ?$", en: "$\\inf D = ?$" }, answer: "-2", answerDisplay: "-2" },
      {
        id: "suites-05-c5",
        kind: "text",
        prompt: { fr: "$\\max A$ existe-t-il ? (répondre « oui » ou « non »)", en: "Does $\\max A$ exist? (answer 'yes' or 'no')" },
        answer: "non",
        answerDisplay: "non",
        aliases: ["no", "nexiste pas", "n'existe pas", "does not exist"],
      },
    ],
  },
  {
    id: "suites-06",
    chapter: "suites-numeriques",
    index: 6,
    difficulty: "difficile",
    topic: { fr: "Itération de Newton", en: "Newton iteration" },
    prompt: {
      fr: "$u_0 = 3$ et $u_{n+1} = \\dfrac{1}{2}\\left(u_n + \\dfrac{2}{u_n}\\right)$. Si la suite converge, quelle est sa limite ?",
      en: "$u_0 = 3$ and $u_{n+1} = \\dfrac{1}{2}\\left(u_n + \\dfrac{2}{u_n}\\right)$. If the sequence converges, what is its limit?",
    },
    answer: "sqrt(2)",
    answerDisplay: "\\sqrt{2}",
    hints: [
      { fr: "Si $u_n \\to \\ell > 0$, passez à la limite dans la récurrence.", en: "If $u_n \\to \\ell > 0$, take limits in the recurrence." },
      { fr: "$\\ell = \\dfrac{1}{2}\\left(\\ell + \\dfrac{2}{\\ell}\\right)$.", en: "$\\ell = \\dfrac{1}{2}\\left(\\ell + \\dfrac{2}{\\ell}\\right)$." },
      { fr: "Solution : $\\ell^2 = 2$ et $\\ell > 0$, donc la limite est $\\sqrt{2}$.", en: "Solution: $\\ell^2 = 2$ and $\\ell > 0$, so the limit is $\\sqrt{2}$." },
    ],
    commonMistakes: [
      {
        answer: "-sqrt(2)",
        category: "sign",
        message: {
          fr: "$u_0 = 3 > 0$ et la récurrence préserve le positif : $\\ell > 0$.",
          en: "$u_0 = 3 > 0$ and the recurrence preserves positivity: $\\ell > 0$.",
        },
      },
      {
        answer: "2",
        category: "method",
        message: {
          fr: "Résolvez $\\ell = (\\ell + 2/\\ell)/2$, pas $\\ell = 2/\\ell$.",
          en: "Solve $\\ell = (\\ell + 2/\\ell)/2$, not $\\ell = 2/\\ell$.",
        },
      },
    ],
  },

  // 06 — Intégration (advanced)
  {
    id: "integration-05",
    chapter: "integration",
    index: 5,
    difficulty: "difficile",
    topic: { fr: "Intégrale de Gauss", en: "Gaussian integral" },
    prompt: {
      fr: "Démontrer que $$\\int_{-\\infty}^{+\\infty} e^{-x^2}\\,dx = \\sqrt{\\pi}.$$ Quelle est la valeur de cette intégrale ?",
      en: "Prove that $$\\int_{-\\infty}^{+\\infty} e^{-x^2}\\,dx = \\sqrt{\\pi}.$$ What is the value of this integral?",
    },
    answer: "sqrt(pi)",
    answerDisplay: "\\sqrt{\\pi}",
    hints: [
      { fr: "Posez $I = \\int_{-\\infty}^{+\\infty} e^{-x^2}dx$ et considérez $I^2$.", en: "Let $I = \\int_{-\\infty}^{+\\infty} e^{-x^2}dx$ and consider $I^2$." },
      { fr: "$I^2 = \\displaystyle\\iint_{\\mathbb{R}^2} e^{-(x^2+y^2)}dx\\,dy$, puis passez en coordonnées polaires.", en: "$I^2 = \\displaystyle\\iint_{\\mathbb{R}^2} e^{-(x^2+y^2)}dx\\,dy$, then switch to polar coordinates." },
      { fr: "$\\int_0^{+\\infty} 2\\pi r e^{-r^2}dr = \\pi$, donc $I = \\sqrt{\\pi}$.", en: "$\\int_0^{+\\infty} 2\\pi r e^{-r^2}dr = \\pi$, so $I = \\sqrt{\\pi}$." },
    ],
    proofSketch: {
      fr: "Par Fubini (intégrande positif), $I^2=\\iint e^{-(x^2+y^2)}dxdy$. En coordonnées polaires, $x^2+y^2=r^2$, $dxdy=r\\,dr\\,d\\theta$, donc $I^2=\\int_0^{2\\pi}d\\theta\\int_0^\\infty r e^{-r^2}dr = 2\\pi\\cdot\\frac12 = \\pi$. Comme $I>0$, $I=\\sqrt{\\pi}$.",
      en: "By Fubini (nonnegative integrand), $I^2=\\iint e^{-(x^2+y^2)}dxdy$. In polar coordinates $x^2+y^2=r^2$, $dxdy=r\\,dr\\,d\\theta$, so $I^2=\\int_0^{2\\pi}d\\theta\\int_0^\\infty r e^{-r^2}dr = 2\\pi\\cdot\\frac12 = \\pi$. Since $I>0$, $I=\\sqrt{\\pi}$.",
    },
    commonMistakes: [
      {
        answer: "pi",
        category: "factor",
        message: {
          fr: "$I^2 = \\pi$, donc $I = \\sqrt{\\pi}$ (oublie de la racine carrée).",
          en: "$I^2 = \\pi$, so $I = \\sqrt{\\pi}$ (missing the square root).",
        },
      },
      {
        answer: "2*sqrt(pi)",
        category: "factor",
        message: {
          fr: "Vérifiez l'intégrale radiale : $\\int_0^\\infty 2\\pi r e^{-r^2}dr = \\pi$.",
          en: "Check the radial integral: $\\int_0^\\infty 2\\pi r e^{-r^2}dr = \\pi$.",
        },
      },
    ],
  },
  {
    id: "integration-06",
    chapter: "integration",
    index: 6,
    difficulty: "moyen",
    topic: { fr: "Substitution", en: "u-substitution" },
    prompt: {
      fr: "Évaluer $$\\int x\\sqrt{x^2+1}\\,dx$$ (avec constante $C$).",
      en: "Evaluate $$\\int x\\sqrt{x^2+1}\\,dx$$ (include constant $C$).",
    },
    answer: "(x^2 + 1)^(3/2)/3 + C",
    answerDisplay: "\\dfrac{1}{3}(x^2+1)^{3/2} + C",
    requiresConstant: true,
    hints: [
      { fr: "Posez $u = x^2 + 1$, donc $du = 2x\\,dx$.", en: "Let $u = x^2 + 1$, so $du = 2x\\,dx$." },
      { fr: "L'intégrale devient $\\dfrac{1}{2}\\int u^{1/2}\\,du$.", en: "The integral becomes $\\dfrac{1}{2}\\int u^{1/2}\\,du$." },
      { fr: "Solution : $\\int x\\sqrt{x^2+1}\\,dx = \\dfrac{1}{3}(x^2+1)^{3/2} + C$.", en: "Solution: $\\int x\\sqrt{x^2+1}\\,dx = \\dfrac{1}{3}(x^2+1)^{3/2} + C$." },
    ],
    commonMistakes: [
      {
        answer: "(x^2 + 1)^(3/2)/3",
        category: "constant",
        message: {
          fr: "La primitive est correcte, mais il manque la constante $+C$.",
          en: "The antiderivative is right, but the constant $+C$ is missing.",
        },
      },
      {
        answer: "2/3 * (x^2 + 1)^(3/2) + C",
        category: "factor",
        message: {
          fr: "Facteur oublié : $x\\,dx = du/2$, donc il faut diviser par $2$.",
          en: "Missing factor: $x\\,dx = du/2$, so divide by $2$.",
        },
      },
    ],
  },
  {
    id: "integration-07",
    chapter: "integration",
    index: 7,
    difficulty: "difficile",
    topic: { fr: "Intégration par parties", en: "Integration by parts" },
    prompt: {
      fr: "Calculer $$\\int_0^1 x e^x\\,dx.$$",
      en: "Compute $$\\int_0^1 x e^x\\,dx.$$",
    },
    answer: "1",
    answerDisplay: "1",
    hints: [
      { fr: "Intégrez par parties avec $u=x$, $dv=e^x dx$.", en: "Integrate by parts with $u=x$, $dv=e^x dx$." },
      { fr: "$\\int x e^x dx = (x-1)e^x$.", en: "$\\int x e^x dx = (x-1)e^x$." },
      { fr: "Solution : $\\int_0^1 x e^x\\,dx = [(x-1)e^x]_0^1 = 0 - (-1) = 1$.", en: "Solution: $\\int_0^1 x e^x\\,dx = [(x-1)e^x]_0^1 = 0 - (-1) = 1$." },
    ],
    commonMistakes: [
      {
        answer: "e",
        category: "method",
        message: {
          fr: "Il faut évaluer la primitive aux deux bornes : $[(x-1)e^x]_0^1 = 0 - (-1)$.",
          en: "Evaluate the antiderivative at both bounds: $[(x-1)e^x]_0^1 = 0 - (-1)$.",
        },
      },
      {
        answer: "-1",
        category: "sign",
        message: {
          fr: "À la borne inférieure, $(0-1)e^0 = -1$ et on soustrait cette valeur : $0 - (-1) = 1$.",
          en: "At the lower bound, $(0-1)e^0 = -1$ and we subtract it: $0 - (-1) = 1$.",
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
