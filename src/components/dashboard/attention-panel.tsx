import { ArrowRightIcon, CircleAlertIcon, CircleCheckIcon, TriangleAlertIcon } from "lucide-react";
import Link from "next/link";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { CountUp } from "./count-up";

export interface AttentionItem {
  id: string;
  /** What the number counts, in full words. */
  label: string;
  /** Short area name, used in the "All clear" list. */
  area: string;
  value: number;
  /** "error" is overdue or broken; "warning" is waiting for a follow-up. */
  severity: "error" | "warning";
  href: string;
  action: string;
}

// Severity shows by colour and by shape (round against triangle), never colour alone.
const STYLES = {
  error: {
    card: "bg-destructive/10 border-destructive/30 hover:border-destructive/60",
    chip: "bg-danger text-danger-foreground",
    icon: CircleAlertIcon,
    button: "border-destructive/40 text-destructive",
  },
  warning: {
    card: "bg-warning/10 border-warning/30 hover:border-warning/60",
    chip: "bg-warning text-warning-foreground",
    icon: TriangleAlertIcon,
    button: "border-warning/40 text-warning",
  },
};

function ProblemCard({ item }: { item: AttentionItem }) {
  const style = STYLES[item.severity];
  const Icon = style.icon;

  return (
    <Link
      href={item.href}
      className={cn(
        "flex h-full flex-wrap items-center justify-between gap-x-3 gap-y-2.5 rounded-lg border p-3.5 transition-colors",
        style.card,
      )}
    >
      <span className="flex min-w-0 flex-1 basis-48 items-center gap-3">
        <span
          className={cn(
            "inline-flex shrink-0 items-center gap-1.5 rounded-md px-2.5 py-1 text-sm font-bold",
            style.chip,
          )}
        >
          <Icon className="size-4" aria-hidden="true" />
          <CountUp value={item.value} />
        </span>
        <span className="min-w-0 text-sm leading-snug font-medium">{item.label}</span>
      </span>
      <span
        className={cn(
          "ml-auto inline-flex shrink-0 items-center gap-1 rounded-lg border bg-card px-3 py-1.5 text-xs font-semibold",
          style.button,
        )}
      >
        {item.action}
        <ArrowRightIcon className="size-3.5" aria-hidden="true" />
      </span>
    </Link>
  );
}

export function AttentionPanel({ items }: { items: AttentionItem[] }) {
  const problems = items.filter((item) => item.value > 0);
  const clear = items.filter((item) => item.value === 0);
  const allClear = problems.length === 0;

  return (
    <Card className="gap-4 px-5">
      <section aria-label="Needs attention" className="flex flex-col gap-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="flex items-center gap-2.5 text-lg font-bold">
            {allClear ? (
              <CircleCheckIcon className="size-6 text-success" aria-hidden="true" />
            ) : (
              <CircleAlertIcon className="size-6 text-destructive" aria-hidden="true" />
            )}
            Needs attention
          </h2>
          <span className="text-xs text-muted-foreground">
            {problems.length} of {items.length} checks need action
          </span>
        </div>

        {allClear ? (
          <p className="text-sm font-medium text-success">Nothing needs attention right now.</p>
        ) : (
          <ul className="grid grid-cols-1 gap-3 md:grid-cols-2">
            {problems.map((item) => (
              <li key={item.id}>
                <ProblemCard item={item} />
              </li>
            ))}
          </ul>
        )}

        {clear.length > 0 && (
          <div className="flex flex-col gap-2 border-t pt-3 sm:flex-row sm:items-start sm:gap-3">
            <span className="shrink-0 text-xs font-medium text-muted-foreground sm:py-1.5">
              All clear:
            </span>
            <ul className="grid grid-cols-1 gap-2 min-[360px]:grid-cols-2 sm:flex sm:min-w-0 sm:flex-wrap">
              {clear.map((item) => (
                <li
                  key={item.id}
                  className="flex min-w-0 items-center gap-1.5 rounded-lg border border-success/30 bg-success/10 px-2.5 py-1 text-xs font-medium text-success sm:rounded-full"
                >
                  <CircleCheckIcon className="size-4 shrink-0" aria-hidden="true" />
                  <span className="min-w-0 break-words">{item.area}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>
    </Card>
  );
}
