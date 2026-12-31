import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import { LanguageProvider } from "@/components/LanguageProvider";
import { EXERCISE_BY_ID } from "../constants/exercises";
import { PROGRESS_STORAGE_KEY } from "../lib/progress";
import { ExerciseWorkspace } from "./ExerciseWorkspace";
import { ProgressProvider } from "./ProgressProvider";

function renderWorkspace(exerciseId = "limites-01") {
  return render(
    <LanguageProvider>
      <ProgressProvider>
        <ExerciseWorkspace exercise={EXERCISE_BY_ID[exerciseId]} />
      </ProgressProvider>
    </LanguageProvider>,
  );
}

describe("ExerciseWorkspace", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    window.localStorage.clear();
  });

  it("renders the exercise statement, input, hints button and tutor panel", () => {
    renderWorkspace();
    expect(screen.getByText(/lim\(x→0\) sin\(3x\)/)).toBeInTheDocument();
    expect(screen.getByRole("textbox", { name: "Votre réponse" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Valider" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Indice 1" })).toBeInTheDocument();
    expect(screen.getByText("Tuteur IA")).toBeInTheDocument();
    expect(screen.getByText("Tuteur IA").closest(".xl\\:sticky")).toBeInTheDocument();
  });

  it("accepts a correct answer and shows the next exercise link", async () => {
    const user = userEvent.setup();
    renderWorkspace();
    await user.type(screen.getByRole("textbox", { name: "Votre réponse" }), "3");
    await user.click(screen.getByRole("button", { name: "Valider" }));

    expect(screen.getByText("Exact. Votre réponse est correcte.")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Exercice suivant/ })).toHaveAttribute(
      "href",
      "/dashboard/exercises/limites-02",
    );
    await waitFor(() => {
      expect(window.localStorage.getItem(PROGRESS_STORAGE_KEY)).toContain("limites-01");
    });
  });

  it("points to the next hint instead of revealing the expected answer on a mistake", async () => {
    const user = userEvent.setup();
    renderWorkspace();
    await user.type(screen.getByRole("textbox", { name: "Votre réponse" }), "1");
    await user.click(screen.getByRole("button", { name: "Valider" }));

    expect(screen.getByText(/Facteur 3 oublié/)).toBeInTheDocument();
    expect(screen.queryByText(/Réponse attendue/)).not.toBeInTheDocument();
    expect(screen.queryByText("Réponse attendue : 3")).not.toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Consulter l'indice 1" }));
    expect(screen.getByText(/sin\(u\)\/u/)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Consulter l'indice 2" })).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Consulter l'indice 2" }));
    expect(screen.getByText(/Réponse attendue/)).toBeInTheDocument();
    expect(screen.getByText("3")).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /Consulter l'indice/ })).not.toBeInTheDocument();
  });

  it("classifies a common mistake and offers the tutor explanation action", async () => {
    const user = userEvent.setup();
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({ mode: "fallback", reply: "Vérifiez le facteur 3." }),
      }),
    );
    renderWorkspace();
    await user.type(screen.getByRole("textbox", { name: "Votre réponse" }), "1");
    await user.click(screen.getByRole("button", { name: "Valider" }));

    expect(screen.getByText(/Facteur 3 oublié/)).toBeInTheDocument();
    expect(screen.getByText("factor")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Expliquer mon erreur" }));
    expect(await screen.findByText("Vérifiez le facteur 3.")).toBeInTheDocument();
  });

  it("reveals progressive hints one at a time", async () => {
    const user = userEvent.setup();
    renderWorkspace();
    expect(screen.queryByText(/sin\(u\)\/u/)).not.toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Indice 1" }));
    expect(screen.getByText(/sin\(u\)\/u/)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Indice 2" })).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Indice 2" }));
    await user.click(screen.getByRole("button", { name: "Indice 3" }));
    expect(screen.getByRole("button", { name: /Tous les indices/ })).toBeDisabled();
  });

  it("does not record invalid syntax as an attempt", async () => {
    const user = userEvent.setup();
    renderWorkspace();
    await user.type(screen.getByRole("textbox", { name: "Votre réponse" }), "2 + * )");
    await user.click(screen.getByRole("button", { name: "Valider" }));

    expect(screen.getByText("Syntaxe")).toBeInTheDocument();
    expect(window.localStorage.getItem(PROGRESS_STORAGE_KEY)).toBeNull();
  });

  it("validates proof checkpoints and offers the proof-idea tutor action", async () => {
    const user = userEvent.setup();
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({ mode: "fallback", reply: "Idée de démonstration." }),
      }),
    );
    renderWorkspace("reels-09");

    expect(screen.getByText(/Démonstration/)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Idée de la démonstration" })).toBeInTheDocument();

    await user.type(screen.getByRole("textbox", { name: "Votre réponse 1" }), "sup A - inf A");
    await user.click(screen.getAllByRole("button", { name: "Vérifier" })[0]);
    expect(screen.getByText("Exact. Cette étape est validée.")).toBeInTheDocument();

    await user.type(screen.getByRole("textbox", { name: "Votre réponse 2" }), "4");
    await user.click(screen.getAllByRole("button", { name: "Vérifier" })[1]);
    expect(screen.getByText("Démonstration validée")).toBeInTheDocument();
  });
});
