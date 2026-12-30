import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { LanguageProvider, useLanguage } from "./LanguageProvider";

function Consumer() {
  const { language, toggleLanguage, setLanguage } = useLanguage();
  return (
    <div>
      <span data-testid="lang">{language}</span>
      <button type="button" onClick={toggleLanguage}>
        Toggle
      </button>
      <button type="button" onClick={() => setLanguage("fr")}>
        French
      </button>
    </div>
  );
}

describe("LanguageProvider", () => {
  it("defaults to French and sets the document lang attribute", () => {
    render(
      <LanguageProvider>
        <Consumer />
      </LanguageProvider>,
    );
    expect(screen.getByTestId("lang")).toHaveTextContent("fr");
    expect(document.documentElement.lang).toBe("fr");
  });

  it("toggles between French and English and persists the choice", async () => {
    const user = userEvent.setup();
    render(
      <LanguageProvider>
        <Consumer />
      </LanguageProvider>,
    );

    await user.click(screen.getByRole("button", { name: "Toggle" }));
    expect(screen.getByTestId("lang")).toHaveTextContent("en");
    expect(document.documentElement.lang).toBe("en");
    expect(window.localStorage.getItem("mathadapt-lang")).toBe("en");

    await user.click(screen.getByRole("button", { name: "French" }));
    expect(screen.getByTestId("lang")).toHaveTextContent("fr");
    expect(window.localStorage.getItem("mathadapt-lang")).toBe("fr");
  });

  it("restores a stored English preference after mount", () => {
    window.localStorage.setItem("mathadapt-lang", "en");
    render(
      <LanguageProvider>
        <Consumer />
      </LanguageProvider>,
    );
    expect(screen.getByTestId("lang")).toHaveTextContent("en");
  });

  it("ignores invalid stored values", () => {
    window.localStorage.setItem("mathadapt-lang", "de");
    render(
      <LanguageProvider>
        <Consumer />
      </LanguageProvider>,
    );
    expect(screen.getByTestId("lang")).toHaveTextContent("fr");
  });

  it("throws when useLanguage is used outside the provider", () => {
    const spy = vi.spyOn(console, "error").mockImplementation(() => {});
    expect(() => render(<Consumer />)).toThrow(
      "useLanguage must be used inside LanguageProvider",
    );
    spy.mockRestore();
  });
});
