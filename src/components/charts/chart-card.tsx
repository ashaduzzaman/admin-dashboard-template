"use client";

import {
  ChartColumnIcon,
  CircleAlertIcon,
  type LucideIcon,
  RotateCcwIcon,
  TableIcon,
} from "lucide-react";
import { type ReactNode, useState } from "react";
import { DateRangeFilter } from "@/components/data/date-range-filter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { PERIOD_OPTIONS, type PeriodKey } from "@/lib/period";
import { cn } from "@/lib/utils";
import type { ChartPeriod } from "./use-chart-period";

export interface ChartTableData {
  columns: string[];
  rows: (string | number)[][];
}

interface ChartCardProps {
  title: string;
  /** What is counted, and over which dates. */
  caption: string;
  /** The same numbers as the drawing, for the table view and screen readers. */
  table: ChartTableData;
  /** Adds a period picker that belongs to this chart alone. */
  filter?: ChartPeriod;
  status?: "ready" | "loading" | "error";
  onRetry?: () => void;
  children: ReactNode;
}

function Message({
  icon: Icon,
  tone,
  title,
  action,
}: {
  icon: LucideIcon;
  tone: string;
  title: string;
  action?: ReactNode;
}) {
  return (
    <div className="flex h-56 flex-col items-center justify-center gap-2 rounded-lg border border-dashed p-4 text-center">
      <Icon className={cn("size-6", tone)} aria-hidden="true" />
      <p className="text-sm font-medium">{title}</p>
      {action}
    </div>
  );
}

function DataView({ caption, table }: { caption: string; table: ChartTableData }) {
  return (
    <Table>
      <TableCaption className="sr-only">{caption}</TableCaption>
      <TableHeader>
        <TableRow>
          {table.columns.map((column, index) => (
            <TableHead key={column} scope="col" className={cn(index > 0 && "text-right")}>
              {column}
            </TableHead>
          ))}
        </TableRow>
      </TableHeader>
      <TableBody>
        {table.rows.map((row) => (
          <TableRow key={row[0]}>
            {row.map((cell, index) => (
              <TableCell
                key={table.columns[index]}
                className={cn(index > 0 && "text-right tabular-nums")}
              >
                {cell}
              </TableCell>
            ))}
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}

export function ChartCard({
  title,
  caption,
  table,
  filter,
  status = "ready",
  onRetry,
  children,
}: ChartCardProps) {
  const [asTable, setAsTable] = useState(false);
  const empty = status === "ready" && table.rows.length === 0;

  return (
    <Card size="sm" className="min-w-0 gap-3 px-4">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="text-sm font-semibold">{title}</h3>
          <p className="mt-0.5 text-xs text-muted-foreground">{caption}</p>
        </div>
        <Button
          variant="ghost"
          size="icon-sm"
          aria-pressed={asTable}
          aria-label={`Show ${title} as a table`}
          onClick={() => setAsTable((current) => !current)}
        >
          {asTable ? <ChartColumnIcon /> : <TableIcon />}
        </Button>
      </div>

      {filter && (
        <div className="flex flex-wrap items-center gap-2">
          <Select
            items={PERIOD_OPTIONS}
            value={filter.period}
            onValueChange={(value) => filter.choose(value as PeriodKey)}
          >
            <SelectTrigger size="sm" className="min-w-40" aria-label={`Period for ${title}`}>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                {PERIOD_OPTIONS.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
          {!filter.isDefault && (
            <Button
              variant="ghost"
              size="sm"
              onClick={filter.reset}
              aria-label={`Reset the period for ${title}`}
            >
              <RotateCcwIcon data-icon="inline-start" />
              Reset
            </Button>
          )}
        </div>
      )}

      {filter?.period === "custom" && (
        <DateRangeFilter
          label={`Dates for ${title}`}
          value={filter.custom}
          onChange={filter.setCustom}
        />
      )}

      <div className="min-w-0" aria-busy={status === "loading"}>
        {status === "loading" ? (
          <Skeleton className="h-56 w-full" />
        ) : status === "error" ? (
          <Message
            icon={CircleAlertIcon}
            tone="text-destructive"
            title="Could not load this chart."
            action={
              onRetry && (
                <Button variant="outline" size="sm" onClick={onRetry}>
                  Try again
                </Button>
              )
            }
          />
        ) : empty ? (
          <Message icon={ChartColumnIcon} tone="text-muted-foreground" title="Nothing to show." />
        ) : asTable ? (
          <div className="h-56 overflow-auto rounded-lg border">
            <DataView caption={caption} table={table} />
          </div>
        ) : (
          <>
            {children}
            <div className="sr-only">
              <DataView caption={caption} table={table} />
            </div>
          </>
        )}
      </div>
    </Card>
  );
}
