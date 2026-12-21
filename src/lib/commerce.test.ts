import { describe, expect, it } from "vitest";
import { isOverdue, orderStatus, orderTotal, stockStatus } from "./commerce";

describe("stockStatus", () => {
  it("separates none, few and enough", () => {
    expect(stockStatus(0).label).toBe("Out of stock");
    expect(stockStatus(9).label).toBe("Low stock");
    expect(stockStatus(10).label).toBe("In stock");
  });
});

describe("orders", () => {
  it("adds lines without rounding noise", () => {
    expect(
      orderTotal([
        { name: "a", quantity: 1, price: 0.1 },
        { name: "b", quantity: 1, price: 0.2 },
      ]),
    ).toBe(0.3);
  });

  it("names the status from the stage", () => {
    expect(orderStatus({ stage: 0 }).key).toBe("unpaid");
    expect(orderStatus({ stage: 2 }).label).toBe("Packed");
    expect(orderStatus({ stage: 4 }).key).toBe("delivered");
    expect(orderStatus({ stage: 4, cancelled: true }).key).toBe("cancelled");
  });

  it("calls only old unpaid orders overdue", () => {
    const today = "2026-12-18";
    expect(isOverdue({ stage: 0, date: "2026-12-01" }, today)).toBe(true);
    expect(isOverdue({ stage: 0, date: "2026-12-11" }, today)).toBe(false);
    expect(isOverdue({ stage: 1, date: "2026-12-01" }, today)).toBe(false);
    expect(isOverdue({ stage: 0, cancelled: true, date: "2026-12-01" }, today)).toBe(false);
  });
});
