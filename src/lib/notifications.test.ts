import { describe, expect, it } from "vitest";
import {
  type AppNotification,
  filterChips,
  filterNotifications,
  groupNotifications,
  timeAgo,
} from "./notifications";

const note = (id: string, fields: Partial<AppNotification>): AppNotification => ({
  id,
  type: "message",
  title: id,
  body: "",
  read: true,
  minutesAgo: 5,
  ...fields,
});

const items = [
  note("old", { type: "low_stock", minutesAgo: 60 * 24 * 90 }),
  note("unread-old", { type: "order_placed", read: false, minutesAgo: 60 * 24 * 10 }),
  note("today", { minutesAgo: 30 }),
  note("week", { type: "user_joined", minutesAgo: 60 * 24 * 3 }),
];

describe("filters", () => {
  it("offers only the areas that have something", () => {
    expect(filterChips([note("a", { type: "low_stock" })]).map((chip) => chip.value)).toEqual([
      "all",
      "unread",
      "inventory",
    ]);
  });

  it("filters by read state and area", () => {
    expect(filterNotifications(items, "unread").map((n) => n.id)).toEqual(["unread-old"]);
    expect(filterNotifications(items, "orders").map((n) => n.id)).toEqual(["unread-old"]);
    expect(filterNotifications(items, "all")).toHaveLength(4);
  });
});

describe("groupNotifications", () => {
  it("puts unread first and groups the rest by age", () => {
    expect(groupNotifications(items).map((g) => [g.label, g.items.map((n) => n.id)])).toEqual([
      ["New", ["unread-old"]],
      ["Today", ["today"]],
      ["This week", ["week"]],
      ["Earlier", ["old"]],
    ]);
  });
});

describe("timeAgo", () => {
  it("uses the largest whole unit", () => {
    expect(timeAgo(0)).toBe("just now");
    expect(timeAgo(59)).toBe("59m ago");
    expect(timeAgo(125)).toBe("2h ago");
    expect(timeAgo(60 * 24 * 3)).toBe("3d ago");
    expect(timeAgo(60 * 24 * 15)).toBe("2w ago");
  });
});
