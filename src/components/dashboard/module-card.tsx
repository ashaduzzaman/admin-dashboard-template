"use client";

import {
  CircleAlertIcon,
  CircleCheckIcon,
  ChevronDownIcon,
  type LucideIcon,
  TriangleAlertIcon,
} from "lucide-react";
import Link from "next/link";
import { useId, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { formatShortDate } from "@/lib/format";
import { cn } from "@/lib/utils";
import { CountUp } from "./count-up";
import { Sparkline, type SparklinePoint } from "./sparkline";

export interface RecentItem {
  id: string;
  title: string;
  detail: string;
  date: string;
  ok: boolean;
}

const TONES = {
  error: {
    box: "bg-destructive/10 text-destructive",
    text: "text-destructive",
    icon: CircleAlertIcon,
    line: "border-destructive/60",
    color: "var(--destructive)",
  },
  warning: {
    box: "bg-warning/10 text-warning",
    text: "text-warning",
    icon: TriangleAlertIcon,
    line: "border-warning/60",
    color: "var(--warning)",
  },
  ok: {
    box: "bg-primary/10 text-primary-text",
    text: "text-success",
    icon: CircleCheckIcon,
    line: "border-primary-text/50",
    color: "var(--primary)",
  },
};

interface ModuleCardProps {
  title: string;
  icon: LucideIcon;
  value: number;
  valueLabel: string;
  /** What is open right now; the card's colours follow the severity. */
  status: { severity: keyof typeof TONES; text: string };
  /** Problems per day. A flat dashed line replaces it when there were none. */
  trend: SparklinePoint[];
  trendLabel: string;
  recent: RecentItem[];
  okLabel: string;
  problemLabel: string;
  href: string;
}

export function ModuleCard({
  title,
  icon: Icon,
  value,
  valueLabel,
  status,
  trend,
  trendLabel,
  recent,
  okLabel,
  problemLabel,
  href,
}: ModuleCardProps) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const tone = TONES[status.severity];
  const StatusIcon = tone.icon;

  return (
    <Card size="sm" className="gap-3 px-4">
      <div className="flex items-start justify-between gap-3">
        <h3 className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">
          {title}
        </h3>
        <span
          className={cn("flex size-8 shrink-0 items-center justify-center rounded-lg", tone.box)}
        >
          <Icon className="size-4.5" aria-hidden="true" />
        </span>
      </div>

      <div className="flex items-end justify-between gap-3">
        <div className="min-w-0">
          <CountUp value={value} className="text-3xl leading-none font-bold" />
          <p className="mt-1 text-xs text-muted-foreground">{valueLabel}</p>
        </div>
        <div className="w-24 shrink-0">
          {trend.some((point) => point.value > 0) ? (
            <Sparkline data={trend} color={tone.color} />
          ) : (
            <div className="flex h-8 items-center" role="img" aria-label={`No ${trendLabel}`}>
              <div className={cn("w-full border-t-2 border-dashed", tone.line)} />
            </div>
          )}
          <p className="mt-0.5 text-right text-xs text-muted-foreground">{trendLabel}</p>
        </div>
      </div>

      <p className={cn("flex items-start gap-1.5 text-sm font-semibold", tone.text)}>
        <StatusIcon className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
        <span className="min-w-0">{status.text}</span>
      </p>

      <button
        type="button"
        onClick={() => setOpen((current) => !current)}
        aria-expanded={open}
        aria-controls={panelId}
        className="flex items-center justify-between border-t pt-2 text-xs font-medium text-muted-foreground hover:text-foreground"
      >
        Recent activity
        <ChevronDownIcon
          className={cn("size-4 transition-transform", open && "rotate-180")}
          aria-hidden="true"
        />
      </button>

      <div
        id={panelId}
        inert={!open}
        className={cn(
          "grid transition-[grid-template-rows,margin] duration-200",
          open ? "grid-rows-[1fr]" : "-mt-3 grid-rows-[0fr]",
        )}
      >
        <div className="overflow-hidden">
          {recent.length === 0 && (
            <p className="py-2 text-sm text-muted-foreground">No recent activity.</p>
          )}
          <ul>
            {recent.slice(0, 5).map((item) => (
              <li
                key={item.id}
                className="flex items-center justify-between gap-2 border-t border-border/50 py-1.5 text-sm"
              >
                <div className="min-w-0">
                  <p className="truncate font-medium">{item.title}</p>
                  <p className="truncate text-xs text-muted-foreground">
                    {item.detail} · {formatShortDate(item.date)}
                  </p>
                </div>
                <Badge variant={item.ok ? "success" : "destructive"}>
                  {item.ok ? (
                    <CircleCheckIcon data-icon="inline-start" aria-hidden="true" />
                  ) : (
                    <CircleAlertIcon data-icon="inline-start" aria-hidden="true" />
                  )}
                  {item.ok ? okLabel : problemLabel}
                </Badge>
              </li>
            ))}
          </ul>
          <Link href={href} className="inline-block pt-2 text-sm font-medium text-primary-text">
            View all →
          </Link>
        </div>
      </div>
    </Card>
  );
}
