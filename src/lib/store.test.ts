import { describe, expect, it, vi } from "vitest";
import { createStore, nextId } from "./store";

const seed = () => [
  { id: "u-1", name: "Alex" },
  { id: "u-2", name: "Sam" },
];

describe("createStore", () => {
  it("adds at the top, updates and removes without touching the seed", () => {
    const rows = seed();
    const store = createStore(rows);
    store.add({ id: "u-3", name: "Priya" });
    store.update("u-1", { name: "Alex M." });
    store.remove("u-2");
    expect(store.get().map((row) => row.name)).toEqual(["Priya", "Alex M."]);
    expect(store.initial()).toEqual(seed());
  });

  it("tells listeners until they unsubscribe", () => {
    const store = createStore(seed());
    const listener = vi.fn();
    const stop = store.subscribe(listener);
    store.remove("u-1");
    stop();
    store.remove("u-2");
    expect(listener).toHaveBeenCalledTimes(1);
  });
});

describe("nextId", () => {
  it("continues after the highest number", () => {
    expect(nextId(seed(), "u-")).toBe("u-3");
    expect(nextId([], "u-")).toBe("u-1");
  });
});
