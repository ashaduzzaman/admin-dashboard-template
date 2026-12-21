import { describe, expect, it } from "vitest";
import { addDays, filterByRange, periodRange, sumByWeek } from "./period";

const days = Array.from({ length: 10 }, (_, i) => ({ date: addDays("2026-03-01", i), sold: 1 }));

describe("periods", () => {
  it("adds days across months", () => {
    expect(addDays("2026-02-28", 1)).toBe("2026-03-01");
    expect(addDays("2026-03-01", -1)).toBe("2026-02-28");
  });

  it("counts a period back from the last day, that day included", () => {
    const custom = { from: "2026-01-01", to: "2026-01-02" };
    expect(periodRange("7d", "2026-03-10", custom)).toEqual({
      from: "2026-03-04",
      to: "2026-03-10",
    });
    expect(periodRange("custom", "2026-03-10", custom)).toEqual(custom);
  });

  it("treats an empty end as no limit", () => {
    expect(filterByRange(days, { from: "2026-03-09", to: "" })).toHaveLength(2);
    expect(filterByRange(days, { from: "", to: "2026-03-01" })).toHaveLength(1);
  });

  it("sums whole weeks counted from the latest day and drops the remainder", () => {
    expect(sumByWeek(days, ["sold"])).toEqual([{ date: "2026-03-04", sold: 7 }]);
  });

  it("keeps a lone short week and copes with no days", () => {
    expect(sumByWeek(days.slice(0, 3), ["sold"])).toEqual([{ date: "2026-03-01", sold: 3 }]);
    expect(sumByWeek([], ["sold"])).toEqual([]);
  });
});
