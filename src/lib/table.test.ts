import { describe, expect, it } from "vitest";
import { nextSort, pageCount, paginate, sortRows } from "./table";

const rows = [
  { name: "Item 10", stock: 3 },
  { name: "Item 2", stock: 12 },
  { name: "Item 1", stock: 7 },
];

describe("sortRows", () => {
  it("sorts text the way people count and numbers by value", () => {
    expect(sortRows(rows, { key: "name", order: "asc" }).map((r) => r.name)).toEqual([
      "Item 1",
      "Item 2",
      "Item 10",
    ]);
    expect(sortRows(rows, { key: "stock", order: "desc" }).map((r) => r.stock)).toEqual([12, 7, 3]);
  });

  it("leaves the given array untouched", () => {
    sortRows(rows, { key: "stock", order: "asc" });
    expect(rows[0]?.name).toBe("Item 10");
  });
});

describe("nextSort", () => {
  it("starts ascending and then flips", () => {
    const first = nextSort(null, "name");
    expect(first).toEqual({ key: "name", order: "asc" });
    expect(nextSort(first, "name")).toEqual({ key: "name", order: "desc" });
    expect(nextSort(first, "stock")).toEqual({ key: "stock", order: "asc" });
  });
});

describe("paginate", () => {
  it("cuts out one page", () => {
    expect(paginate([1, 2, 3, 4, 5], 2, 2)).toEqual({ page: 2, rows: [3, 4] });
  });

  it("clamps a page that no longer exists", () => {
    expect(paginate([1, 2, 3], 9, 2)).toEqual({ page: 2, rows: [3] });
    expect(paginate([], 3, 2)).toEqual({ page: 1, rows: [] });
    expect(pageCount(0, 10)).toBe(1);
  });
});
