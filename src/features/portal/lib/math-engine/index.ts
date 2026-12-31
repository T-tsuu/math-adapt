import type { CheckResult, Exercise } from "../../types/exercise";
import { checkAnswer } from "./check";

export interface MathEngine {
  readonly name: string;
  check(exercise: Exercise, rawAnswer: string): CheckResult;
}

/** In-app TypeScript CAS. Swap this implementation for a SymPy service if needed. */
export const mathjsEngine: MathEngine = {
  name: "mathjs",
  check: checkAnswer,
};

export { checkAnswer, checkCheckpoint, isEquivalent, normalizeTextAnswer } from "./check";
export { normalizeMathInput } from "./normalize";
