"use client";

import { ArrowDownIcon, ArrowUpIcon, ChevronsUpDownIcon, InboxIcon } from "lucide-react";
import type { KeyboardEvent, ReactNode } from "react";
import { Card } from "@/components/ui/card";
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { SortState } from "@/lib/table";
import { cn } from "@/lib/utils";

export interface Column<T> {
  key: string;
  /** Empty for a column of row actions. */
  header: string;
  cell?: (row: T) => ReactNode;
  sortable?: boolean;
  /** The column that becomes the heading of each card on a phone. */
  mobileTitle?: boolean;
  className?: string;
}

interface DataTableProps<T> {
  columns: Column<T>[];
  rows: T[];
  getRowId: (row: T) => string;
  caption: string;
  sort?: SortState | null;
  onSort?: (key: string) => void;
  onRowClick?: (row: T) => void;
  loading?: boolean;
  skeletonRows?: number;
  emptyTitle?: string;
  emptyDescription?: string;
  className?: string;
}

const SKELETON_WIDTHS = ["85%", "60%", "70%", "50%", "90%", "65%"];

function value<T extends object>(row: T, column: Column<T>) {
  if (column.cell) return column.cell(row);
  return String((row as Record<string, unknown>)[column.key] ?? "—");
}

/**
 * A table where there is room and a stack of cards where there is not, from one
 * column list. It goes by its own width, so a sidebar or panel is accounted for.
 */
export function DataTable<T extends object>({
  columns,
  rows,
  getRowId,
  caption,
  sort,
  onSort,
  onRowClick,
  loading = false,
  skeletonRows = 5,
  emptyTitle = "Nothing here yet",
  emptyDescription,
  className,
}: DataTableProps<T>) {
  const title = columns.find((column) => column.mobileTitle);
  const fields = columns.filter((column) => column !== title);

  // A clickable row can also be reached with Tab and opened with Enter or Space.
  // Keys pressed on a button or link inside the row are left to that control.
  function rowProps(row: T) {
    if (!onRowClick) return {};
    return {
      tabIndex: 0,
      onClick: () => onRowClick(row),
      onKeyDown: (event: KeyboardEvent) => {
        if (event.target !== event.currentTarget) return;
        if (event.key !== "Enter" && event.key !== " ") return;
        event.preventDefault();
        onRowClick(row);
      },
    };
  }

  if (!loading && rows.length === 0) {
    return (
      <Card className={className}>
        <Empty>
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <InboxIcon />
            </EmptyMedia>
            <EmptyTitle>{emptyTitle}</EmptyTitle>
            {emptyDescription && <EmptyDescription>{emptyDescription}</EmptyDescription>}
          </EmptyHeader>
        </Empty>
      </Card>
    );
  }

  const placeholders = Array.from({ length: skeletonRows }, (_, index) => index);

  return (
    <Card className={cn("@container gap-0 py-0", className)} aria-busy={loading || undefined}>
      {/* Narrow: one card per row */}
      <ul className="divide-y divide-border/50 @2xl:hidden">
        {loading
          ? placeholders.map((index) => (
              <li key={index} className="flex flex-col gap-3 p-4">
                <Skeleton className="h-3 w-2/3" />
                <Skeleton className="h-3 w-full" />
                <Skeleton className="h-3 w-1/2" />
              </li>
            ))
          : rows.map((row) => (
              <li
                key={getRowId(row)}
                {...rowProps(row)}
                className={cn(
                  "flex flex-col gap-2.5 p-4",
                  onRowClick && "cursor-pointer -outline-offset-2 active:bg-muted/40",
                )}
              >
                {title && <div className="pb-1">{value(row, title)}</div>}
                {fields.map((column) =>
                  column.header === "" ? (
                    <div key={column.key} className="flex justify-end pt-1">
                      {value(row, column)}
                    </div>
                  ) : (
                    <div key={column.key} className="flex items-start justify-between gap-4">
                      <span className="shrink-0 pt-0.5 text-xs font-medium text-muted-foreground">
                        {column.header}
                      </span>
                      <span className="min-w-0 text-right text-sm">{value(row, column)}</span>
                    </div>
                  ),
                )}
              </li>
            ))}
      </ul>

      <div className="hidden @2xl:block">
        <Table>
          <caption className="sr-only">{caption}</caption>
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              {columns.map((column) => {
                const canSort = Boolean(column.sortable && onSort);
                const order = canSort && sort?.key === column.key ? sort.order : null;
                const SortIcon =
                  order === "asc"
                    ? ArrowUpIcon
                    : order === "desc"
                      ? ArrowDownIcon
                      : ChevronsUpDownIcon;
                return (
                  <TableHead
                    key={column.key}
                    scope="col"
                    aria-sort={order ? (order === "asc" ? "ascending" : "descending") : undefined}
                    className={cn("relative", canSort && "p-0", column.className)}
                  >
                    {canSort ? (
                      <button
                        type="button"
                        onClick={() => onSort?.(column.key)}
                        className="flex h-11 w-full items-center gap-2 px-4 text-left -outline-offset-2 select-none hover:text-foreground"
                      >
                        {column.header}
                        <SortIcon className="size-3.5 opacity-60" aria-hidden="true" />
                      </button>
                    ) : (
                      column.header || <span className="sr-only">Actions</span>
                    )}
                  </TableHead>
                );
              })}
            </TableRow>
          </TableHeader>
          <TableBody>
            {loading
              ? placeholders.map((rowIndex) => (
                  <TableRow key={rowIndex}>
                    {columns.map((column, columnIndex) => (
                      <TableCell key={column.key}>
                        <Skeleton
                          className="h-3"
                          style={{
                            width:
                              SKELETON_WIDTHS[(rowIndex + columnIndex) % SKELETON_WIDTHS.length],
                          }}
                        />
                      </TableCell>
                    ))}
                  </TableRow>
                ))
              : rows.map((row) => (
                  <TableRow
                    key={getRowId(row)}
                    {...rowProps(row)}
                    className={cn(onRowClick && "cursor-pointer -outline-offset-2")}
                  >
                    {columns.map((column) => (
                      <TableCell key={column.key} className={column.className}>
                        {value(row, column)}
                      </TableCell>
                    ))}
                  </TableRow>
                ))}
          </TableBody>
        </Table>
      </div>
    </Card>
  );
}
