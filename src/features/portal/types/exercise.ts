export interface LocalizedText {
  fr: string;
  en: string;
}

export type ChapterSlug =
  | "reels-ensembles"
  | "limites-continuite"
  | "derivation"
  | "etude-fonctions"
  | "suites-numeriques"
  | "integration";

export type Difficulty = "facile" | "moyen" | "difficile";

export type ExerciseKind = "compute" | "proof";

export type ErrorCategory =
  | "syntax"
  | "sign"
  | "factor"
  | "constant"
  | "chain-rule"
  | "algebra"
  | "domain"
  | "method";

export interface Chapter {
  slug: ChapterSlug;
  number: string;
  name: LocalizedText;
  tag: LocalizedText;
}

export interface CommonMistake {
  answer: string;
  category: ErrorCategory;
  message: LocalizedText;
}

export interface Checkpoint {
  id: string;
  prompt: LocalizedText;
  answer: string;
  answerDisplay: string;
  /** "text" uses normalized string matching; default is mathjs expression checking. */
  kind?: "compute" | "text";
  aliases?: string[];
  requiresConstant?: boolean;
  commonMistakes?: CommonMistake[];
  hints?: [LocalizedText, LocalizedText, LocalizedText];
}

export interface Exercise {
  id: string;
  chapter: ChapterSlug;
  index: number;
  difficulty: Difficulty;
  /** "proof" exercises are solved through deterministic checkpoints + tutor critique. */
  kind?: ExerciseKind;
  topic: LocalizedText;
  prompt: LocalizedText;
  answer: string;
  answerDisplay: string;
  /** For indefinite integrals: missing "+ C" is reported as a constant error. */
  requiresConstant?: boolean;
  hints: [LocalizedText, LocalizedText, LocalizedText];
  commonMistakes?: CommonMistake[];
  /** Reference proof ideas given to the tutor (never shown verbatim as the answer). */
  proofSketch?: LocalizedText;
  checkpoints?: Checkpoint[];
}

export interface CheckResult {
  status: "correct" | "incorrect" | "invalid";
  category?: ErrorCategory;
  message: LocalizedText;
  expected?: string;
}
