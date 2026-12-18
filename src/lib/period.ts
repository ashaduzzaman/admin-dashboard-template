// Reporting periods over "YYYY-MM-DD" days. All arithmetic is in UTC.

export type PeriodKey = "7d" | "30d" | "90d" | "custom";

export const PERIOD_OPTIONS: { value: PeriodKey; label: string }[] = [
  { value: "7d", label: "Last 7 days" },
  { value: "30d", label: "Last 30 days" },
  { value: "90d", label: "Last 90 days" },
  { value: "custom", label: "Custom dates" },
];

export interface Range {
  from: string;
  to: string;
}

export function addDays(day: string, amount: number) {
  const date = new Date(`${day}T00:00:00Z`);
  date.setUTCDate(date.getUTCDate() + amount);
  return date.toISOString().slice(0, 10);
}

/** The dates a period covers, counted back from the last day with data. */
export function periodRange(period: PeriodKey, lastDay: string, custom: Range): Range {
  if (period === "custom") return custom;
  return { from: addDays(lastDay, 1 - Number.parseInt(period, 10)), to: lastDay };
}

/** An empty end means "no limit" on that side. */
export function filterByRange<T extends { date: string }>(points: T[], { from, to }: Range) {
  return points.filter((p) => (!from || p.date >= from) && (!to || p.date <= to));
}

/**
 * Sums the numbers of every seven days, counted from the end. Each bar takes the
 * date of its first day. Days left over at the start are dropped, because a short
 * first bar would read as a fall; fewer than seven days in all make one bar.
 */
export function sumByWeek<K extends string>(
  points: ({ date: string } & Record<K, number>)[],
  keys: K[],
) {
  const weeks: ({ date: string } & Record<K, number>)[] = [];
  const first = points.length < 7 ? points.length : 7;
  for (let end = points.length; end >= first && end > 0; end -= 7) {
    const slice = points.slice(Math.max(0, end - 7), end);
    const totals = Object.fromEntries(
      keys.map((key) => [key, slice.reduce((sum, point) => sum + point[key], 0)]),
    ) as Record<K, number>;
    weeks.unshift({ date: slice[0]!.date, ...totals });
  }
  return weeks;
}
