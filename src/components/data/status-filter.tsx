"use client";

import type { ReactNode } from "react";
import { type CellStatus, STATUS_LABELS, type StatusFilterValue } from "@/lib/matrix";
import { cn } from "@/lib/utils";
import { CellStatusChip } from "./status-chip";

const STATUSES: CellStatus[] = ["ok", "due-soon", "expired", "no-expiry", "completed"];

interface StatusFilterProps {
  value: StatusFilterValue | null;
  onChange: (value: StatusFilterValue | null) => void;
}

// The legend above a matrix. Each entry is also a filter: pick it to show only
// that status, pick it again to show everything.
export function StatusFilter({ value, onChange }: StatusFilterProps) {
  const button = (status: StatusFilterValue, className: string, content: ReactNode) => (
    <button
      key={status}
      type="button"
      data-compact
      aria-pressed={value === status}
      title={value === status ? "Show all" : `Show only ${STATUS_LABELS[status]}`}
      onClick={() => onChange(value === status ? null : status)}
      className={cn(
        "inline-flex items-center rounded-sm transition hover:brightness-110",
        className,
        value === status && "ring-2 ring-primary-text ring-offset-2 ring-offset-background",
      )}
    >
      {content}
    </button>
  );

  return (
    <div role="group" aria-label="Filter by status" className="flex flex-wrap items-center gap-3">
      {STATUSES.map((status) => button(status, "", <CellStatusChip status={status} />))}
      {button(
        "na",
        "text-muted-foreground gap-1.5 px-2 py-1 text-xs",
        <>
          <span className="size-2.5 rounded-sm border border-dashed border-muted-foreground" />
          {STATUS_LABELS.na}
        </>,
      )}
    </div>
  );
}
