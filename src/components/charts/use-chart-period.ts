"use client";

import { useState } from "react";
import { type PeriodKey, periodRange, type Range } from "@/lib/period";

/** The period picked on one chart, and the dates it covers. */
export function useChartPeriod(defaultPeriod: PeriodKey, lastDay: string) {
  const [period, setPeriod] = useState<PeriodKey>(defaultPeriod);
  const [custom, setCustom] = useState<Range>({ from: "", to: "" });
  const range = periodRange(period, lastDay, custom);

  return {
    period,
    range,
    custom,
    setCustom,
    isDefault: period === defaultPeriod,
    choose(next: PeriodKey) {
      // Custom dates start from what is already showing.
      if (next === "custom") setCustom(range);
      setPeriod(next);
    },
    reset() {
      setPeriod(defaultPeriod);
    },
  };
}

export type ChartPeriod = ReturnType<typeof useChartPeriod>;
