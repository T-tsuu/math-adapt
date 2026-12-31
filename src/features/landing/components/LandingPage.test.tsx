import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { LanguageProvider } from "@/components/LanguageProvider";
import { SiteHeader } from "@/components/SiteHeader";
import { COPY } from "../constants/copy";
import { LandingPage } from "./LandingPage";

function renderLanding() {
  return render(
    <LanguageProvider>
      <SiteHeader />
      <LandingPage />
    </LanguageProvider>,
  );
}

describe("LandingPage", () => {
  it("renders all five sections with French copy by default", () => {
    renderLanding();
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      "Les maths,enfin comprises.",
    );
    expect(screen.getByText("Une erreur, un pas en avant.")).toBeInTheDocument();
    expect(screen.getByText("Le portail, en mouvement.")).toBeInTheDocument();
    expect(screen.getByText("6 chapitres. Zéro angle mort.")).toBeInTheDocument();
    expect(screen.getByText("Prêt à comprendre ?")).toBeInTheDocument();
  });

  it("renders the four loop steps and six chapters", () => {
    renderLanding();
    expect(screen.getAllByText(/Résoudre|Analyser|Comprendre|Progresser/)).toHaveLength(4);
    expect(screen.getByText("Réels & ensembles")).toBeInTheDocument();
    expect(screen.getByText("Intégration")).toBeInTheDocument();
  });

  it("links to the dashboard from the hero and final CTA", () => {
    renderLanding();
    const links = screen.getAllByRole("link", { name: /Entrer dans le portail|Ouvrir le portail/ });
    expect(links.length).toBeGreaterThanOrEqual(2);
    links.forEach((link) => expect(link).toHaveAttribute("href", "/dashboard"));
  });

  it("switches the showcase tabs and updates the panel content", async () => {
    const user = userEvent.setup();
    renderLanding();

    expect(screen.getByText(/Calculer la limite/)).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Analyse" }));
    expect(screen.getByText(/Erreur détectée/)).toBeInTheDocument();
    expect(screen.queryByText(/Calculer la limite/)).not.toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Tuteur" }));
    expect(screen.getByText(/Pourquoi le résultat est-il 3/)).toBeInTheDocument();
  });

  it("marks the active tab with aria-pressed", async () => {
    const user = userEvent.setup();
    renderLanding();
    expect(screen.getByRole("button", { name: "Énoncé" })).toHaveAttribute("aria-pressed", "true");
    await user.click(screen.getByRole("button", { name: "Tuteur" }));
    expect(screen.getByRole("button", { name: "Tuteur" })).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByRole("button", { name: "Énoncé" })).toHaveAttribute("aria-pressed", "false");
  });

  it("updates all landing copy when the language is switched to English", async () => {
    const user = userEvent.setup();
    renderLanding();

    await user.click(screen.getByRole("button", { name: "en" }));
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      "Math,finally understood.",
    );
    expect(screen.getByText("6 chapters. No blind spots.")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Problem" })).toBeInTheDocument();
  });

  it("renders the media showcase images with accessible names", () => {
    renderLanding();
    expect(screen.getByRole("img", { name: /Courbe de fonction/ })).toBeInTheDocument();
    expect(screen.getByRole("img", { name: /Fiche de formules/ })).toBeInTheDocument();
  });

  it("links every chapter card to its dashboard chapter page", () => {
    renderLanding();
    const slugs = [
      "reels-ensembles",
      "limites-continuite",
      "derivation",
      "etude-fonctions",
      "suites-numeriques",
      "integration",
    ];
    for (const slug of slugs) {
      expect(
        screen.getByRole("link", { name: new RegExp(COPY.fr.chapters.items.find((i) => i.slug === slug)!.name) }),
      ).toHaveAttribute("href", `/dashboard/chapitres/${slug}`);
    }
  });

  it("hides the hero eyebrow pill and uses an opaque readable exercise card", () => {
    const { container } = renderLanding();
    expect(screen.queryByText("ANALYSE 1 · L1 S1 · ALGÉRIE")).not.toBeInTheDocument();
    expect(container.querySelector(".glass-solid.iso-tilt")).toBeInTheDocument();
    expect(screen.getByText(/f\(x\) = x²·eˣ/)).toHaveClass("font-semibold");
  });
});
