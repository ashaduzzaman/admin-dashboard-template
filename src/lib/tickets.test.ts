import { describe, expect, it } from "vitest";
import { byActivity, matchesTicket, type Ticket, type TicketMessage, ticketState } from "./tickets";

const message = (side: TicketMessage["side"], date: string, time = "09:00"): TicketMessage => ({
  id: `${side}-${date}-${time}`,
  side,
  author: side,
  text: "Hello",
  date,
  time,
});

const ticket = (messages: TicketMessage[], closed = false): Ticket => ({
  id: "T-1",
  subject: "Cannot download invoice",
  requester: "Dana Ruiz",
  company: "Northwind Traders",
  assignee: "",
  priority: "Normal",
  closed,
  messages,
});

describe("tickets", () => {
  it("waits while the last word is theirs", () => {
    expect(ticketState(ticket([message("them", "2026-12-01")]))).toBe("waiting");
    expect(ticketState(ticket([message("them", "2026-12-01"), message("us", "2026-12-02")]))).toBe(
      "answered",
    );
  });

  it("stays closed whoever spoke last", () => {
    expect(ticketState(ticket([message("them", "2026-12-01")], true))).toBe("closed");
  });

  it("sorts by the newest message, to the minute", () => {
    const early = ticket([message("them", "2026-12-02", "08:00")]);
    const late = ticket([message("them", "2026-12-02", "17:30")]);
    expect([early, late].sort(byActivity)).toEqual([late, early]);
  });

  it("searches the number, subject, person and company", () => {
    const one = ticket([]);
    expect(["t-1", "invoice", "dana", "northwind", ""].every((q) => matchesTicket(one, q))).toBe(
      true,
    );
    expect(matchesTicket(one, "refund")).toBe(false);
  });
});
