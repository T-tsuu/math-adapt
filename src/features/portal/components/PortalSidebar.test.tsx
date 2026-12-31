import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { LanguageProvider } from "@/components/LanguageProvider";
import { CHAPTERS } from "../constants/exercises";
import { ProgressProvider } from "./ProgressProvider";
import { PortalSidebar } from "./PortalSidebar";

function renderSidebar() {
  return render(
    <LanguageProvider>
      <ProgressProvider>
        <PortalSidebar />
      </ProgressProvider>
    </LanguageProvider>,
  );
}

describe("PortalSidebar", () => {
  it("renders portal navigation and all six chapter links", () => {
    renderSidebar();
    expect(screen.getByRole("link", { name: /Tableau de bord/ })).toHaveAttribute(
      "href",
      "/dashboard",
    );
    expect(screen.getByRole("link", { name: /Exercices/ })).toHaveAttribute(
      "href",
      "/dashboard/exercises",
    );
    expect(screen.getByRole("link", { name: /Tuteur IA/ })).toHaveAttribute(
      "href",
      "/dashboard/tutor",
    );

    for (const chapter of CHAPTERS) {
      expect(
        screen.getByRole("link", { name: new RegExp(chapter.name.fr) }),
      ).toHaveAttribute("href", `/dashboard/chapitres/${chapter.slug}`);
    }
  });

  it("marks the active dashboard link", () => {
    renderSidebar();
    expect(screen.getByRole("link", { name: /Tableau de bord/ })).toHaveAttribute(
      "data-active",
      "true",
    );
  });

  it("switches labels to English and provides a link back to the landing page", async () => {
    const user = userEvent.setup();
    renderSidebar();

    await user.click(screen.getAllByRole("button", { name: "en" })[0]);
    expect(screen.getByRole("link", { name: /Dashboard/ })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Back to site/ })).toHaveAttribute(
      "href",
      "/",
    );
  });

  it("opens and closes the mobile drawer", async () => {
    const user = userEvent.setup();
    renderSidebar();
    await user.click(screen.getByRole("button", { name: "Ouvrir le menu" }));
    expect(screen.getByRole("button", { name: "Fermer le menu" })).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Fermer le menu" }));
    expect(screen.queryByRole("button", { name: "Fermer le menu" })).not.toBeInTheDocument();
  });

  it("closes the mobile drawer when navigating to another portal page", async () => {
    const user = userEvent.setup();
    renderSidebar();
    await user.click(screen.getByRole("button", { name: "Ouvrir le menu" }));
    expect(screen.getByRole("button", { name: "Fermer le menu" })).toBeInTheDocument();

    await user.click(screen.getAllByRole("link", { name: /Exercices/ })[0]);
    expect(screen.queryByRole("button", { name: "Fermer le menu" })).not.toBeInTheDocument();
  });

  it("shows the MathAdapt icon mark in the phone header bar", () => {
    const { container } = renderSidebar();
    const mobileBar = container.querySelector(".lg\\:hidden");
    expect(mobileBar?.querySelector("svg")).toBeInTheDocument();
    expect(mobileBar?.querySelector("a")).toHaveAttribute("aria-label", "MathAdapt — accueil");
  });

  it("does not render the landing page's top navigation links", () => {
    renderSidebar();
    expect(screen.queryByRole("link", { name: "Méthode" })).not.toBeInTheDocument();
    expect(screen.queryByRole("link", { name: "Aperçu" })).not.toBeInTheDocument();
  });
});
