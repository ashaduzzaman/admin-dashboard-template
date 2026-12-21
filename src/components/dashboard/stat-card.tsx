import type { LucideIcon } from "lucide-react";
import { ArrowDownIcon, ArrowUpIcon, MinusIcon } from "lucide-react";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { CountUp } from "./count-up";

const TONES = {
  default: "text-foreground",
  primary: "text-primary-text",
  success: "text-success",
  warning: "text-warning",
  destructive: "text-destructive",
} as const;

interface StatCardProps {
  label: string;
  /** A number counts up; a string (a duration, a price) is written as it is. */
  value: number | string;
  suffix?: string;
  icon?: LucideIcon;
  tone?: keyof typeof TONES;
  /** Change against the previous period, e.g. { percent: 12, good: true }. */
  change?: { percent: number; good: boolean };
  note?: string;
}

export function StatCard({
  label,
  value,
  suffix,
  icon: Icon,
  tone = "default",
  change,
  note,
}: StatCardProps) {
  const flat = change?.percent === 0;
  const Arrow = flat ? MinusIcon : change && change.percent < 0 ? ArrowDownIcon : ArrowUpIcon;

  return (
    <Card size="sm" className="min-w-0 justify-between gap-2 px-4">
      <div className="flex items-start justify-between gap-2">
        <p className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">
          {label}
        </p>
        {Icon && <Icon className={cn("size-5 shrink-0", TONES[tone])} aria-hidden="true" />}
      </div>
      <div className="flex flex-col gap-1">
        <p className={cn("flex items-baseline gap-1 tabular-nums", TONES[tone])}>
          {typeof value === "number" ? (
            <CountUp value={value} className="text-3xl font-bold" />
          ) : (
            <span className="text-3xl font-bold">{value}</span>
          )}
          {suffix && <span className="text-sm font-medium">{suffix}</span>}
        </p>
        {change && (
          <p
            className={cn(
              "flex items-center gap-1 text-xs font-medium",
              flat ? "text-muted-foreground" : change.good ? "text-success" : "text-destructive",
            )}
          >
            <Arrow className="size-3.5" aria-hidden="true" />
            {flat
              ? "No change"
              : `${Math.abs(change.percent)}% ${change.percent < 0 ? "down" : "up"}`}
          </p>
        )}
        {note && <p className="text-xs text-muted-foreground">{note}</p>}
      </div>
    </Card>
  );
}
