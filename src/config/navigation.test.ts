import { describe, expect, it } from "vitest";
import { activeHref, activeSectionKey, isActivePath } from "./navigation";

describe("navigation", () => {
  it("matches a page and what is under it, not a page that only starts the same", () => {
    expect(isActivePath("/products/42", "/products")).toBe(true);
    expect(isActivePath("/products-archive", "/products")).toBe(false);
    expect(isActivePath("/users", "/")).toBe(false);
  });

  it("highlights the most specific item", () => {
    expect(activeHref("/orders/new")).toBe("/orders/new");
    expect(activeHref("/orders/7/print")).toBe("/orders");
    expect(activeHref("/nowhere")).toBeNull();
  });

  it("opens the section that holds the current page", () => {
    expect(activeSectionKey("/users")).toBe("admin");
    expect(activeSectionKey("/")).toBeNull();
  });
});
