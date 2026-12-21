import type { LucideIcon } from "lucide-react";
import { Card } from "@/components/ui/card";
import { formatNumber } from "@/lib/format";
import { cn } from "@/lib/utils";

export interface StatRow {
  label: string;
  value: number;
  icon: LucideIcon;
}

export interface StatGroup {
  /** Small heading above the rows; leave out for a card with one group. */
  label?: string;
  rows: StatRow[];
}

interface GroupedStatCardProps {
  title: string;
  icon: LucideIcon;
  groups: StatGroup[];
}

/** Several related counts in one card. Zeroes are muted so they do not compete. */
export function GroupedStatCard({ title, icon: Icon, groups }: GroupedStatCardProps) {
  return (
    <Card size="sm" className="gap-3 px-4">
      <h3 className="flex items-center gap-2 text-sm font-semibold">
        <Icon className="size-4.5 text-primary-text" aria-hidden="true" />
        {title}
      </h3>
      {groups.map((group, index) => (
        <div key={group.label ?? index} className={cn(index > 0 && "border-t pt-2")}>
          {group.label && (
            <p className="pb-1 text-xs font-semibold tracking-wider text-muted-foreground uppercase">
              {group.label}
            </p>
          )}
          <dl>
            {group.rows.map(({ label, value, icon: RowIcon }) => (
              <div key={label} className="flex items-center justify-between gap-3 py-1 text-sm">
                <dt className="flex min-w-0 items-center gap-2 text-muted-foreground">
                  <RowIcon className="size-4 shrink-0" aria-hidden="true" />
                  <span className="truncate">{label}</span>
                </dt>
                <dd
                  className={cn(
                    "tabular-nums",
                    value === 0 ? "text-muted-foreground" : "font-bold",
                  )}
                >
                  {formatNumber(value)}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      ))}
    </Card>
  );
}
