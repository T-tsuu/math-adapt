import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Badge } from "./Badge";
import { Button } from "./Button";
import { Card, CardContent, CardHeader } from "./Card";
import { Input } from "./Input";
import { Progress } from "./Progress";

describe("UI primitives", () => {
  it("renders Button variants and handles clicks", async () => {
    const onClick = vi.fn();
    const user = userEvent.setup();
    render(<Button variant="accent" onClick={onClick}>Valider</Button>);
    const button = screen.getByRole("button", { name: "Valider" });
    expect(button.className).toContain("bg-terracotta");
    await user.click(button);
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("supports asChild for link buttons", () => {
    render(
      <Button asChild>
        <a href="/dashboard">Portail</a>
      </Button>,
    );
    const link = screen.getByRole("link", { name: "Portail" });
    expect(link).toHaveAttribute("href", "/dashboard");
    expect(link.className).toContain("rounded-full");
  });

  it("renders Card composition and Badge variants", () => {
    render(
      <Card data-testid="card">
        <CardHeader>Titre</CardHeader>
        <CardContent>
          <Badge variant="sage">Résolu</Badge>
        </CardContent>
      </Card>,
    );
    expect(screen.getByTestId("card").className).toContain("glass");
    expect(screen.getByText("Titre")).toBeInTheDocument();
    expect(screen.getByText("Résolu").className).toContain("bg-sage");
  });

  it("renders Input with accessible label and change events", async () => {
    const user = userEvent.setup();
    render(<Input aria-label="Réponse" placeholder="2*x" />);
    const input = screen.getByRole("textbox", { name: "Réponse" });
    await user.type(input, "2*x");
    expect(input).toHaveValue("2*x");
  });

  it("renders Progress with clamped aria values", () => {
    const { rerender } = render(<Progress value={150} />);
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "100");
    rerender(<Progress value={-20} />);
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "0");
  });
});
