import { describe, expect, it } from "vitest";
import { certificateStatus } from "./certificates";

const status = (expires: string) =>
  certificateStatus({ id: "a:b", kind: "expires", expires }, "2026-03-01");

describe("certificate status", () => {
  it("is expired from the day after the end date", () => {
    expect(status("2026-02-28")).toBe("expired");
    expect(status("2026-03-01")).toBe("due-soon");
  });

  it("is due soon up to thirty days ahead", () => {
    expect(status("2026-03-31")).toBe("due-soon");
    expect(status("2026-04-01")).toBe("ok");
  });

  it("ignores dates for certificates that do not end", () => {
    expect(certificateStatus({ id: "a:b", kind: "none" }, "2026-03-01")).toBe("no-expiry");
    expect(certificateStatus({ id: "a:b", kind: "once" }, "2026-03-01")).toBe("completed");
  });
});
