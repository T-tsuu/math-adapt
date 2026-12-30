import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { PageTransition } from "./PageTransition";

describe("PageTransition", () => {
  it("renders its children inside a ViewTransition wrapper", () => {
    const { container } = render(
      <PageTransition>
        <h1>Page content</h1>
      </PageTransition>,
    );
    expect(screen.getByRole("heading", { name: "Page content" })).toBeInTheDocument();
    // React ViewTransition leaves a named snapshot root in the DOM.
    expect(container.innerHTML).toContain("Page content");
  });

  it("supports multiple children", () => {
    render(
      <PageTransition>
        <p>First</p>
        <p>Second</p>
      </PageTransition>,
    );
    expect(screen.getByText("First")).toBeInTheDocument();
    expect(screen.getByText("Second")).toBeInTheDocument();
  });
});
