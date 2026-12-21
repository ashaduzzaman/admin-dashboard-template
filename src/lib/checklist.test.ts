import { describe, expect, it } from "vitest";
import { checklistProgress, type ChecklistTemplate, moveEntry, templateError } from "./checklist";

const template: ChecklistTemplate = {
  id: "t",
  name: "Opening",
  sections: [
    {
      id: "s",
      title: "Front",
      items: [
        { id: "a", label: "Doors", type: "pass", required: true },
        { id: "b", label: "Temperature", type: "number", required: true },
        { id: "c", label: "Comments", type: "text", required: false },
      ],
    },
  ],
};

describe("checklist progress", () => {
  it("counts what is left among the required items", () => {
    expect(checklistProgress(template, {}).label).toBe("2 items left");
    expect(checklistProgress(template, { a: { result: "ok" } }).label).toBe("1 item left");
    expect(checklistProgress(template, { a: { result: "ok" }, b: { value: " " } }).ready).toBe(
      false,
    );
  });

  it("asks for a note with every problem", () => {
    const answers = { a: { result: "problem" as const }, b: { value: "4" } };
    expect(checklistProgress(template, answers).label).toBe("Add a note to 1 problem");
    const noted = { ...answers, a: { result: "problem" as const, note: "Stuck" } };
    expect(checklistProgress(template, noted)).toMatchObject({ ready: true, percent: 67 });
  });
});

describe("template editing", () => {
  it("moves an entry and stops at the ends", () => {
    expect(moveEntry([1, 2, 3], 0, 1)).toEqual([2, 1, 3]);
    expect(moveEntry([1, 2, 3], 2, 1)).toEqual([1, 2, 3]);
    expect(moveEntry([1, 2, 3], 0, -1)).toEqual([1, 2, 3]);
  });

  it("names the first thing that stops a save", () => {
    expect(templateError(template)).toBeNull();
    expect(templateError({ ...template, name: " " })).toBe("Give the template a name.");
    expect(templateError({ ...template, sections: [] })).toBe("Add at least one item.");
  });
});
