const UNICODE_MAP: Record<string, string> = {
  "−": "-",
  "–": "-",
  "—": "-",
  "×": "*",
  "·": "*",
  "÷": "/",
  "²": "^2",
  "³": "^3",
  "⁴": "^4",
  "ˣ": "^x",
  "π": "pi",
  "≤": "<=",
  "≥": ">=",
  "∞": "inf",
  "′": "'",
};

const FUNCTION_NAMES = new Set([
  "sin",
  "cos",
  "tan",
  "exp",
  "log",
  "sqrt",
  "abs",
  "pi",
  "inf",
  "min",
  "max",
]);

/** Convert student-friendly math notation into mathjs-compatible syntax. */
export function normalizeMathInput(raw: string): string {
  let input = raw.trim();
  if (!input) return "";

  input = input.replace(/√\(([^)]+)\)/g, "sqrt($1)");
  input = input.replace(/√(\d+)/g, "sqrt($1)");
  input = input.replace(/√([a-zA-Zπ]+)/g, "sqrt($1)");
  for (const [symbol, replacement] of Object.entries(UNICODE_MAP)) {
    input = input.split(symbol).join(replacement);
  }

  input = input.replace(/\bln\b/gi, "log");
  input = input.replace(/\|([^|]+)\|/g, "abs($1)");
  input = input.replace(/\s+/g, "");

  // Keep only the right-hand side when the student writes "x = 7" or "f'(x) = ...".
  const comparisonIndex = input.search(/(?<![<>!])=(?!=)/);
  if (comparisonIndex !== -1) {
    input = input.slice(comparisonIndex + 1);
  }

  // Implicit multiplication after a digit: 2x -> 2*x, 2(x+1) -> 2*(x+1)
  input = input.replace(/(?<=\d)(?=[a-zA-Z(])/g, "*");
  // Implicit multiplication after ')' : (x+1)(x-1) -> (x+1)*(x-1)
  input = input.replace(/(?<=\))(?=[a-zA-Z\d(])/g, "*");
  // Implicit multiplication before '(' when it is not a function call: x( -> x*(
  input = input.replace(/([a-zA-Z]+)\(/g, (match, name: string) =>
    FUNCTION_NAMES.has(name.toLowerCase()) ? match : `${name}*(`,
  );

  return input;
}
