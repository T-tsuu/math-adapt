import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import { LanguageProvider } from "@/components/LanguageProvider";
import { TutorPanel } from "./TutorPanel";

function renderTutor() {
  return render(
    <LanguageProvider>
      <TutorPanel exerciseId="limites-01" category="factor" />
    </LanguageProvider>,
  );
}

describe("TutorPanel", () => {
  afterEach(() => vi.unstubAllGlobals());

  it("sends a message and displays the AI reply with mode badge", async () => {
    const user = userEvent.setup();
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ mode: "ai", reply: "Pensez au facteur 3." }),
    });
    vi.stubGlobal("fetch", fetchMock);
    renderTutor();

    await user.type(screen.getByRole("textbox", { name: "Votre question…" }), "Aide");
    await user.click(screen.getByRole("button", { name: "Envoyer" }));

    expect(await screen.findByText("Pensez au facteur 3.")).toBeInTheDocument();
    expect(screen.getByText("OPENROUTER")).toBeInTheDocument();
    const payload = JSON.parse(fetchMock.mock.calls[0][1].body as string);
    expect(payload).toMatchObject({ exerciseId: "limites-01", category: "factor", language: "fr" });
  });

  it("falls back locally when the network fails", async () => {
    const user = userEvent.setup();
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("offline")));
    renderTutor();

    await user.type(screen.getByRole("textbox", { name: "Votre question…" }), "Aide");
    await user.click(screen.getByRole("button", { name: "Envoyer" }));

    expect(await screen.findByText(/Indice 1/)).toBeInTheDocument();
    expect(screen.getByText("MODE LOCAL")).toBeInTheDocument();
  });

  it("fills the viewport height on desktop and caps it elsewhere", () => {
    const { container } = render(
      <LanguageProvider>
        <TutorPanel exerciseId="limites-01" />
      </LanguageProvider>,
    );
    const card = container.firstElementChild as HTMLElement;
    expect(card.className).toContain("max-h-[calc(100svh-2rem)]");
    expect(card.className).toContain("xl:h-[calc(100svh-2rem)]");
    expect(card.className).not.toContain("h-full");
  });

  it("offers the contextual error explanation action", async () => {
    const user = userEvent.setup();
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({ mode: "fallback", reply: "Explication locale." }),
      }),
    );
    renderTutor();

    await user.click(screen.getByRole("button", { name: "Expliquer mon erreur" }));
    expect(await screen.findByText("Explication locale.")).toBeInTheDocument();
  });
});
