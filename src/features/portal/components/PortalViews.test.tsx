import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { LanguageProvider } from "@/components/LanguageProvider";
import {
  CHAPTER_BY_SLUG,
  EXERCISES,
  getChapterExercises,
} from "../constants/exercises";
import { ChapterView } from "./ChapterView";
import { DashboardOverview } from "./DashboardOverview";
import { ExerciseCatalog } from "./ExerciseCatalog";
import { ProgressProvider } from "./ProgressProvider";
import { TutorStandalone } from "./TutorStandalone";

function renderView(ui: React.ReactNode) {
  return render(
    <LanguageProvider>
      <ProgressProvider>{ui}</ProgressProvider>
    </LanguageProvider>,
  );
}

describe("portal views", () => {
  it("renders dashboard overview stats, chapter links and recommendation", () => {
    renderView(<DashboardOverview />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      "Votre progression",
    );
    expect(screen.getByText("Résolus").nextElementSibling).toHaveTextContent(
      `0 / ${EXERCISES.length}`,
    );
    expect(screen.getByRole("link", { name: /Continuer/ })).toHaveAttribute(
      "href",
      `/dashboard/exercises/${EXERCISES[0].id}`,
    );
    expect(screen.getByRole("link", { name: /Réels & ensembles/ })).toHaveAttribute(
      "href",
      "/dashboard/chapitres/reels-ensembles",
    );
  });

  it("renders every exercise card in the catalogue and filters by difficulty", async () => {
    const user = userEvent.setup();
    renderView(<ExerciseCatalog />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      "Tous les exercices",
    );
    const links = screen.getAllByRole("link").filter((link) =>
      (link.getAttribute("href") ?? "").startsWith("/dashboard/exercises/"),
    );
    expect(links).toHaveLength(EXERCISES.length);

    await user.click(screen.getByRole("button", { name: "Démonstration" }));
    const proofLinks = screen.getAllByRole("link").filter((link) =>
      (link.getAttribute("href") ?? "").startsWith("/dashboard/exercises/"),
    );
    expect(proofLinks.length).toBe(EXERCISES.filter((e) => e.kind === "proof").length);
    expect(proofLinks.length).toBeGreaterThanOrEqual(6);
  });

  it("renders a chapter view with all of its exercises", () => {
    renderView(<ChapterView chapter={CHAPTER_BY_SLUG["derivation"]} />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Dérivation");
    expect(
      screen.getAllByRole("link").filter((link) =>
        (link.getAttribute("href") ?? "").startsWith("/dashboard/exercises/"),
      ),
    ).toHaveLength(getChapterExercises("derivation").length);
  });

  it("lets the standalone tutor switch between free chat and exercise context", async () => {
    const user = userEvent.setup();
    renderView(<TutorStandalone />);
    expect(screen.queryByLabelText(/Exercice contextuel/)).not.toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /02 · Limites/ }));
    expect(screen.getByLabelText(/Exercice contextuel/)).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Cours libre" }));
    expect(screen.queryByLabelText(/Exercice contextuel/)).not.toBeInTheDocument();
  });

  it("renders portal views in English when the stored language is EN", () => {
    window.localStorage.setItem("mathadapt-lang", "en");
    renderView(<DashboardOverview />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      "Your progress",
    );
    expect(screen.getByText("Solved")).toBeInTheDocument();
  });
});
