import { describe, it, expect } from "vitest";
import { DEFAULT_DATE_HINT, dateFormatHint, needsDateHint } from "./date-hint";

describe("dateFormatHint", () => {
  it("is mm/dd/yyyy for English, which is what the page language en gives", () => {
    expect(dateFormatHint("en")).toBe("mm/dd/yyyy");
    expect(dateFormatHint("en-US")).toBe("mm/dd/yyyy");
  });

  it("follows the order and separators of other languages", () => {
    expect(dateFormatHint("en-CA")).toBe("yyyy-mm-dd");
    expect(dateFormatHint("de-DE")).toBe("dd.mm.yyyy");
    expect(dateFormatHint("en-GB")).toBe("dd/mm/yyyy");
  });

  it("falls back to the English form for a language it does not know or none at all", () => {
    expect(dateFormatHint("not a language!")).toBe(DEFAULT_DATE_HINT);
    expect(dateFormatHint("")).toMatch(/^[mdy/.\- ]+$/);
    expect(dateFormatHint(undefined)).toMatch(/^[mdy/.\- ]+$/);
  });

  it("always names all three parts and keeps no invisible characters", () => {
    for (const language of ["en", "fr-CA", "ja", "ko", "ar-EG", "he", "fa", "zh-TW"]) {
      const hint = dateFormatHint(language);
      expect(hint, language).toContain("mm");
      expect(hint, language).toContain("dd");
      expect(hint, language).toContain("yyyy");
      expect(hint, language).not.toMatch(/[‎‏؜]/);
    }
  });
});

describe("needsDateHint", () => {
  it("is off where an empty date box is as wide as a full one (it draws its own mm/dd/yyyy)", () => {
    expect(needsDateHint(131, 131)).toBe(false);
    expect(needsDateHint(129, 131)).toBe(false);
  });

  it("is on where an empty date box is much narrower than a full one (it draws nothing)", () => {
    expect(needsDateHint(4, 78)).toBe(true);
    expect(needsDateHint(0, 70)).toBe(true);
  });

  it("ignores a gap too small to be the missing hint", () => {
    expect(needsDateHint(100, 108)).toBe(false);
    expect(needsDateHint(100, 109)).toBe(true);
  });
});
