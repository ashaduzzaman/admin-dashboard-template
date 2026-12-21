import { describe, expect, it } from "vitest";
import { headlineStats, ordersByStatus, salesByDay, ticketsByDay } from "./analytics";

describe("demo analytics", () => {
  it("has whole, non-negative daily figures", () => {
    for (const day of salesByDay) {
      expect(Number.isInteger(day.website) && day.website >= 0).toBe(true);
      expect(Number.isInteger(day.store) && day.store >= 0).toBe(true);
    }
    for (const day of ticketsByDay) {
      expect(day.opened).toBeGreaterThanOrEqual(0);
      expect(day.resolved).toBeGreaterThanOrEqual(0);
    }
  });

  it("keeps the status bars adding up to the month's orders", () => {
    expect(ordersByStatus.reduce((sum, row) => sum + row.value, 0)).toBe(headlineStats.orders);
    expect(ordersByStatus.every((row) => row.value >= 0)).toBe(true);
  });
});
