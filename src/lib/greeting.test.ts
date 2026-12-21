import { describe, expect, it } from "vitest";
import { greetingFor } from "./greeting";

const at = (hour: number) => new Date(2026, 0, 1, hour);

describe("greetingFor", () => {
  it("changes at noon and at six", () => {
    expect(greetingFor(at(0))).toBe("Good morning");
    expect(greetingFor(at(11))).toBe("Good morning");
    expect(greetingFor(at(12))).toBe("Good afternoon");
    expect(greetingFor(at(17))).toBe("Good afternoon");
    expect(greetingFor(at(18))).toBe("Good evening");
  });
});
