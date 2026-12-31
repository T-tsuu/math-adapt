import { create, all, type MathNode } from "mathjs";
import type {
  Checkpoint,
  CheckResult,
  Exercise,
  LocalizedText,
} from "../../types/exercise";
import { normalizeMathInput } from "./normalize";

const math = create(all);

const CONSTANTS = new Set([
  "e",
  "pi",
  "i",
  "C",
  "inf",
  "true",
  "false",
  "sin",
  "cos",
  "tan",
  "exp",
  "log",
  "sqrt",
  "abs",
  "min",
  "max",
]);
const CONSTANT_SCOPE = { e: Math.E, pi: Math.PI };
const SAMPLES = [0.37, 1.13, 2.29, -0.61, 3.41];
const TOLERANCE = 1e-6;

const GENERIC_MESSAGES: Record<string, LocalizedText> = {
  algebra: {
    fr: "Ce n'est pas encore la bonne réponse. Vérifiez chaque étape de calcul.",
    en: "Not quite the right answer. Check each step of your calculation.",
  },
  invalid: {
    fr: "Expression non reconnue. Essayez une écriture plus simple (ex. 2*x, sin(x), x^2).",
    en: "Expression not recognized. Try a simpler notation (e.g. 2*x, sin(x), x^2).",
  },
  empty: {
    fr: "Écrivez une réponse avant de valider.",
    en: "Write an answer before submitting.",
  },
};

function symbolsOf(node: MathNode): string[] {
  const names = new Set<string>();
  node.traverse((child) => {
    // Nodes from `create(all)` expose isSymbolNode rather than sharing the top-level class.
    const symbol = child as MathNode & { isSymbolNode?: boolean; name?: string };
    if (symbol.isSymbolNode && symbol.name && !CONSTANTS.has(symbol.name)) {
      names.add(symbol.name);
    }
  });
  return [...names];
}

function closeEnough(a: number, b: number): boolean {
  if (!Number.isFinite(a) || !Number.isFinite(b)) return false;
  return Math.abs(a - b) <= TOLERANCE * Math.max(1, Math.abs(b));
}

function toComparable(value: unknown): number | number[] | null {
  const resolved = math.isMatrix(value) ? value.toArray() : value;
  if (typeof resolved === "number") return resolved;
  if (Array.isArray(resolved)) {
    const numbers = resolved.flatMap((item): number[] =>
      typeof item === "number" ? [item] : [],
    );
    return numbers.length === resolved.length ? numbers : null;
  }
  return null;
}

function valuesMatch(a: unknown, b: unknown): boolean | null {
  const left = toComparable(a);
  const right = toComparable(b);
  if (left === null || right === null) return null;
  if (typeof left === "number" && typeof right === "number") {
    return closeEnough(left, right);
  }
  if (Array.isArray(left) && Array.isArray(right)) {
    return (
      left.length === right.length &&
      left.every((value, index) => closeEnough(value, right[index]))
    );
  }
  return null;
}

/** Numeric evaluation of two expression strings, with sampling over their free symbols. */
function numericallyEquivalent(left: string, right: string): boolean {
  try {
    const leftNode = math.parse(left);
    const rightNode = math.parse(right);
    const variables = [...new Set([...symbolsOf(leftNode), ...symbolsOf(rightNode)])];

    if (variables.length === 0) {
      return (
        valuesMatch(
          math.evaluate(left, CONSTANT_SCOPE),
          math.evaluate(right, CONSTANT_SCOPE),
        ) === true
      );
    }

    let validPoints = 0;
    for (const value of SAMPLES) {
      const scope = {
        ...CONSTANT_SCOPE,
        ...Object.fromEntries(variables.map((name) => [name, value])),
      };
      try {
        const match = valuesMatch(
          math.evaluate(left, scope),
          math.evaluate(right, scope),
        );
        if (match === false) return false;
        if (match === true) validPoints += 1;
      } catch {
        // Skip points outside the domain (e.g. log of a negative number).
      }
    }
    return validPoints >= 2;
  } catch {
    return false;
  }
}

/** Symbolic or numerical equivalence between two normalized math expressions. */
export function isEquivalent(left: string, right: string): boolean {
  if (left === right) return true;
  try {
    const diff = math.simplify(`(${left}) - (${right})`);
    if (diff.toString() === "0") return true;
    const value = math.evaluate(diff.toString());
    if (typeof value === "number" && closeEnough(value, 0)) return true;
  } catch {
    // Fall through to numeric sampling (handles exp/e^x, matrices, domains).
  }
  return numericallyEquivalent(left, right);
}

/** Deterministic answer verification and error classification, backed by mathjs. */
export function checkAnswer(exercise: Exercise, rawAnswer: string): CheckResult {
  const normalized = normalizeMathInput(rawAnswer);
  if (!normalized) {
    return { status: "invalid", message: GENERIC_MESSAGES.empty };
  }

  try {
    math.parse(normalized);
  } catch {
    return { status: "invalid", category: "syntax", message: GENERIC_MESSAGES.invalid };
  }

  const expected = normalizeMathInput(exercise.answer);
  if (isEquivalent(normalized, expected)) {
    return {
      status: "correct",
      message: {
        fr: "Exact. Votre réponse est correcte.",
        en: "Correct. Your answer is right.",
      },
    };
  }

  for (const mistake of exercise.commonMistakes ?? []) {
    if (isEquivalent(normalized, normalizeMathInput(mistake.answer))) {
      return {
        status: "incorrect",
        category: mistake.category,
        message: mistake.message,
        expected: exercise.answerDisplay,
      };
    }
  }

  if (exercise.requiresConstant) {
    const withoutConstant = expected.replace(/\s*\+\s*C$/, "");
    if (isEquivalent(normalized, withoutConstant)) {
      return {
        status: "incorrect",
        category: "constant",
        message: {
          fr: "La forme est correcte, mais il manque la constante d'intégration + C.",
          en: "The form is right, but the integration constant + C is missing.",
        },
        expected: exercise.answerDisplay,
      };
    }
  }

  if (isEquivalent(normalized, `-(${expected})`)) {
    return {
      status: "incorrect",
      category: "sign",
      message: {
        fr: "Attention au signe : votre résultat est l'opposé de la réponse attendue.",
        en: "Watch the sign: your result is the opposite of the expected answer.",
      },
      expected: exercise.answerDisplay,
    };
  }

  return {
    status: "incorrect",
    category: "algebra",
    message: GENERIC_MESSAGES.algebra,
    expected: exercise.answerDisplay,
  };
}

/** Normalize a short conceptual answer for text-based proof checkpoints. */
export function normalizeTextAnswer(raw: string): string {
  return raw
    .replace(/[–—−]/g, "-")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/\$/g, "")
    .replace(/\\(left|right|text|operatorname)/g, "")
    .replace(/[^a-z0-9+\-*/^=<>()]|\\neq/g, "")
    .trim();
}

/** Verify one checkpoint of a proof exercise (text match or mathjs equivalence). */
export function checkCheckpoint(checkpoint: Checkpoint, rawAnswer: string): CheckResult {
  if (checkpoint.kind === "text") {
    const normalized = normalizeTextAnswer(rawAnswer);
    if (!normalized) return { status: "invalid", message: GENERIC_MESSAGES.empty };
    const accepted = [checkpoint.answerDisplay, ...(checkpoint.aliases ?? [])].map(
      normalizeTextAnswer,
    );
    if (accepted.some((value) => value && value === normalized)) {
      return {
        status: "correct",
        message: {
          fr: "Exact. Cette étape est validée.",
          en: "Correct. This step is validated.",
        },
      };
    }
    return {
      status: "incorrect",
      category: "method",
      message: {
        fr: "Ce n'est pas l'étape clé attendue. Reprenez la définition ou demandez un indice.",
        en: "This isn't the expected key step. Revisit the definition or ask for a hint.",
      },
      expected: checkpoint.answerDisplay,
    };
  }

  return checkAnswer(
    {
      id: checkpoint.id,
      chapter: "reels-ensembles",
      index: 0,
      difficulty: "difficile",
      topic: { fr: "", en: "" },
      prompt: checkpoint.prompt,
      answer: checkpoint.answer,
      answerDisplay: checkpoint.answerDisplay,
      requiresConstant: checkpoint.requiresConstant,
      hints: checkpoint.hints ?? [
        { fr: "Reprenez la définition.", en: "Go back to the definition." },
        { fr: "Isolez l'expression clé.", en: "Isolate the key expression." },
        { fr: "Vérifiez par un cas simple.", en: "Check with a simple case." },
      ],
      commonMistakes: checkpoint.commonMistakes ?? [],
    },
    rawAnswer,
  );
}
