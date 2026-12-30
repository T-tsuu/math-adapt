import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { PortalShell } from "./PortalShell";

describe("PortalShell", () => {
  it("renders the empty dashboard placeholder", () => {
    render(<PortalShell />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      "Votre espace d’apprentissage",
    );
    expect(screen.getByText(/exercices interactifs/i)).toBeInTheDocument();
  });

  it("provides a back link to the landing page", () => {
    render(<PortalShell />);
    const back = screen.getByRole("link", { name: /Retour à l’accueil/ });
    expect(back).toHaveAttribute("href", "/");
  });
});
