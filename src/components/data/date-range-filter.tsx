"use client";

import { Input } from "@/components/ui/input";
import { useDraft } from "@/hooks/use-draft";

export interface DateRange {
  from: string;
  to: string;
}

// A date box reports 0002-11-30 and the like while its year is still being typed.
// Such a value stays in the box but is not passed on.
const isFinished = (day: string) => day === "" || day >= "1900";

interface DateRangeFilterProps {
  value: DateRange;
  onChange: (value: DateRange) => void;
  /** Name of the group, for a page with more than one. */
  label?: string;
}

export function DateRangeFilter({
  value,
  onChange,
  label = "Date range filter",
}: DateRangeFilterProps) {
  const [from, setFrom] = useDraft(value.from);
  const [to, setTo] = useDraft(value.to);

  return (
    <div role="group" aria-label={label} className="w-full min-w-0 md:w-fit">
      {/* Side by side only where each box has room to show a whole date. */}
      <div className="grid grid-cols-[repeat(auto-fit,minmax(8.5rem,1fr))] gap-2 sm:w-fit sm:grid-cols-2">
        <label className="flex min-w-0 flex-col gap-1 text-xs text-muted-foreground">
          <span>From</span>
          <Input
            type="date"
            className="sm:w-40"
            value={from}
            max={value.to || undefined}
            onChange={(event) => {
              const next = event.target.value;
              setFrom(next);
              if (!isFinished(next)) return;
              // A start after the end clears the end.
              onChange({ from: next, to: value.to && next && next > value.to ? "" : value.to });
            }}
            onBlur={() => {
              if (!isFinished(from)) setFrom(value.from);
            }}
          />
        </label>
        <label className="flex min-w-0 flex-col gap-1 text-xs text-muted-foreground">
          <span>To</span>
          <Input
            type="date"
            className="sm:w-40"
            value={to}
            min={value.from || undefined}
            onChange={(event) => {
              const next = event.target.value;
              setTo(next);
              if (!isFinished(next)) return;
              onChange({
                from: value.from && next && next < value.from ? "" : value.from,
                to: next,
              });
            }}
            onBlur={() => {
              if (!isFinished(to)) setTo(value.to);
            }}
          />
        </label>
      </div>
    </div>
  );
}
