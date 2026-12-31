import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { MathText, renderMathHtml } from "./MathText";

describe("MathText", () => {
  it("renders inline and display LaTeX with KaTeX", () => {
    const html = renderMathHtml("Soit $x^2 < 2$ et $$\\int_0^1 x\\,dx = \\frac{1}{2}$$");
    expect(html).toContain("katex");
    expect(html).toContain("katex-display");
    const { container } = render(<MathText text="Soit $x^2 < 2$" />);
    expect(container.querySelector(".katex")).toBeInTheDocument();
    expect(screen.getByText(/Soit/)).toBeInTheDocument();
  });

  it("escapes plain HTML text to prevent injection", () => {
    const html = renderMathHtml("<script>alert(1)</script> & $x$");
    expect(html).toContain("&lt;script&gt;");
    expect(html).not.toContain("<script>");
  });

  it("does not throw on malformed LaTeX", () => {
    expect(() => renderMathHtml("$\\unknowncommand{")).not.toThrow();
  });

  it("renders plain text unchanged", () => {
    render(<MathText text="Calculer la limite" />);
    expect(screen.getByText("Calculer la limite")).toBeInTheDocument();
  });
});
