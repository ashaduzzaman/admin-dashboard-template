import { describe, expect, it } from "vitest";
import { isEmail, nameFromEmail, newPasswordErrors, passwordStrength } from "./validation";

describe("validation", () => {
  it("accepts ordinary addresses only", () => {
    expect(isEmail(" alex@example.com ")).toBe(true);
    expect(isEmail("alex@example")).toBe(false);
    expect(isEmail("alex example.com")).toBe(false);
  });

  it("grades a password by length and kinds of character", () => {
    expect(passwordStrength("abc")).toBe(0);
    expect(passwordStrength("abcdefgh")).toBe(1);
    expect(passwordStrength("abcdEFGH")).toBe(2);
    expect(passwordStrength("abcdEF12")).toBe(3);
    expect(passwordStrength("abcdEF1!")).toBe(4);
  });

  it("reports a short or mismatched new password", () => {
    expect(Object.keys(newPasswordErrors("short", "short"))).toEqual(["password"]);
    expect(Object.keys(newPasswordErrors("longenough", "different"))).toEqual(["confirm"]);
    expect(newPasswordErrors("longenough", "longenough")).toEqual({});
  });

  it("turns an address into a display name", () => {
    expect(nameFromEmail("alex.morgan@example.com")).toBe("Alex Morgan");
    expect(nameFromEmail("sam@example.com")).toBe("Sam");
  });
});
