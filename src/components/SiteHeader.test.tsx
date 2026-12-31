import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { LanguageProvider } from "./LanguageProvider";
import { SiteHeader } from "./SiteHeader";

function renderHeader() {
  return render(
    <LanguageProvider>
      <SiteHeader />
    </LanguageProvider>,
  );
}

describe("SiteHeader", () => {
  it("shows French navigation by default and anchors header for view transitions", () => {
    renderHeader();
    expect(screen.getByRole("link", { name: "Méthode" })).toHaveAttribute("href", "/#methode");
    expect(screen.getByRole("link", { name: "Aperçu" })).toHaveAttribute("href", "/#apercu");
    expect(screen.getByRole("link", { name: "Chapitres" })).toHaveAttribute("href", "/#chapitres");
    expect(screen.getByRole("link", { name: /Ouvrir le portail/ })).toHaveAttribute("href", "/dashboard");
    expect(screen.getByRole("button", { name: "fr" })).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByRole("banner")).toHaveStyle({ viewTransitionName: "site-header" });
  });

  it("switches to English labels when EN is clicked", async () => {
    const user = userEvent.setup();
    renderHeader();

    await user.click(screen.getByRole("button", { name: "en" }));
    expect(screen.getByRole("button", { name: "en" })).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByRole("link", { name: "Method" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Open portal/ })).toBeInTheDocument();
  });

  it("collapses the portal CTA to the arrow only on phones", () => {
    renderHeader();
    const cta = screen.getByRole("link", { name: "Ouvrir le portail" });
    expect(cta).toHaveAttribute("aria-label", "Ouvrir le portail");
    expect(cta.querySelector("span.max-sm\\:hidden")).toHaveTextContent("Ouvrir le portail");
  });

  it("allows switching back to French", async () => {
    const user = userEvent.setup();
    renderHeader();

    await user.click(screen.getByRole("button", { name: "en" }));
    await user.click(screen.getByRole("button", { name: "fr" }));
    expect(screen.getByRole("link", { name: /Ouvrir le portail/ })).toBeInTheDocument();
  });
});
