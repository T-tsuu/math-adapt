import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { PortalCursor } from "./PortalCursor";

describe("PortalCursor", () => {
  it("applies and cleans up the portal cursor class", () => {
    const { unmount } = render(<PortalCursor />);
    expect(document.documentElement.classList.contains("has-portal-cursor")).toBe(true);
    unmount();
    expect(document.documentElement.classList.contains("has-portal-cursor")).toBe(false);
  });
});
