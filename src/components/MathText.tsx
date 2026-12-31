import katex from "katex";

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function renderInline(text: string): string {
  return text
    .split(/(\$[^$\n]+\$)/g)
    .map((part) =>
      part.startsWith("$") && part.endsWith("$") && part.length > 2
        ? katex.renderToString(part.slice(1, -1), {
            displayMode: false,
            throwOnError: false,
            trust: false,
            strict: false,
          })
        : escapeHtml(part),
    )
    .join("");
}

/** Render text containing $inline$ and $$display$$ LaTeX with KaTeX. */
export function renderMathHtml(text: string): string {
  return text
    .split(/(\$\$[\s\S]+?\$\$)/g)
    .map((part) =>
      part.startsWith("$$") && part.endsWith("$$") && part.length > 4
        ? katex.renderToString(part.slice(2, -2).trim(), {
            displayMode: true,
            throwOnError: false,
            trust: false,
            strict: false,
          })
        : renderInline(part),
    )
    .join("");
}

export function MathText({
  text,
  className,
  as = "div",
}: {
  text: string;
  className?: string;
  as?: "div" | "span";
}) {
  const html = renderMathHtml(text);
  const Tag = as;
  return <Tag className={className} dangerouslySetInnerHTML={{ __html: html }} />;
}
