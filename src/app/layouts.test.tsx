import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { LanguageProvider } from "@/components/LanguageProvider";
import MarketingLayout from "./(marketing)/layout";
import PortalLayout from "./(portal)/layout";

describe("layout navigation mapping", () => {
  it("shows the custom cursor and top nav on the marketing surface", () => {
    const { container } = render(
      <LanguageProvider>
        <MarketingLayout>
          <div>Landing content</div>
        </MarketingLayout>
      </LanguageProvider>,
    );
    expect(screen.getByRole("banner")).toBeInTheDocument();
    expect(container.querySelector(".cursor-ring")).toBeInTheDocument();
    expect(document.documentElement.classList.contains("has-custom-cursor")).toBe(true);
  });

  it("uses the sidebar with the normal cursor on the portal surface", () => {
    const { container, unmount } = render(
      <LanguageProvider>
        <PortalLayout>
          <div>Portal content</div>
        </PortalLayout>
      </LanguageProvider>,
    );
    expect(screen.getByRole("link", { name: /Tableau de bord/ })).toBeInTheDocument();
    expect(container.querySelector(".cursor-ring")).not.toBeInTheDocument();
    expect(document.documentElement.classList.contains("has-custom-cursor")).toBe(false);
    expect(document.documentElement.classList.contains("has-portal-cursor")).toBe(true);
    unmount();
    expect(document.documentElement.classList.contains("has-portal-cursor")).toBe(false);
  });

  it("restores the normal cursor when leaving the marketing layout", () => {
    const { unmount } = render(
      <LanguageProvider>
        <MarketingLayout>
          <div>Landing content</div>
        </MarketingLayout>
      </LanguageProvider>,
    );
    expect(document.documentElement.classList.contains("has-custom-cursor")).toBe(true);
    unmount();
    expect(document.documentElement.classList.contains("has-custom-cursor")).toBe(false);
  });
});
