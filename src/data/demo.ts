import { addDays } from "@/lib/period";

/** Every invented record is dated relative to this day. Change it to move them all. */
export const DEMO_TODAY = "2026-12-18";

export const daysAgo = (count: number) => addDays(DEMO_TODAY, -count);

/** One point per day ending on DEMO_TODAY, oldest first. */
export const lastDays = (values: number[]) =>
  values.map((value, index) => ({ date: daysAgo(values.length - 1 - index), value }));
