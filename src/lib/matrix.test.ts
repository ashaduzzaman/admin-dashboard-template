import { describe, expect, it } from "vitest";
import { cellKey, filterByStatus, filterMatrix, matchesStatus, type MatrixCell } from "./matrix";

const people = [
  { id: "p1", name: "Ada Park", code: "E100" },
  { id: "p2", name: "Sam Safety", code: "E200" },
];
const requirements = [
  { id: "r1", name: "Fire safety" },
  { id: "r2", name: "First aid" },
];
const cells = new Map<string, MatrixCell>([
  [cellKey("p1", "r1"), { status: "ok" }],
  [cellKey("p2", "r2"), { status: "expired" }],
]);

const names = (items: { name: string }[]) => items.map((item) => item.name);

describe("filterMatrix", () => {
  it("shows everything for a blank query", () => {
    expect(filterMatrix(people, requirements, "  ")).toEqual({ people, requirements });
  });

  it("narrows only the columns when the query names a person or code", () => {
    const result = filterMatrix(people, requirements, "e100");
    expect(names(result.people)).toEqual(["Ada Park"]);
    expect(result.requirements).toEqual(requirements);
  });

  it("narrows both axes when both match", () => {
    const result = filterMatrix(people, requirements, "safety");
    expect(names(result.people)).toEqual(["Sam Safety"]);
    expect(names(result.requirements)).toEqual(["Fire safety"]);
  });

  it("shows nothing when neither matches", () => {
    expect(filterMatrix(people, requirements, "zzz")).toEqual({ people: [], requirements: [] });
  });
});

describe("status filter", () => {
  it("treats a missing cell as N/A", () => {
    expect(matchesStatus(undefined, "na")).toBe(true);
    expect(matchesStatus(undefined, "ok")).toBe(false);
    expect(matchesStatus(undefined, null)).toBe(true);
  });

  it("keeps only people and requirements with a cell in that state", () => {
    const result = filterByStatus(people, requirements, cells, "expired");
    expect(names(result.people)).toEqual(["Sam Safety"]);
    expect(names(result.requirements)).toEqual(["First aid"]);
  });
});
