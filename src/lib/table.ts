// Sorting and paging for tables that hold their rows in the browser.

export type SortOrder = "asc" | "desc";

export interface SortState {
  key: string;
  order: SortOrder;
}

/** Clicking the sorted column flips it; clicking another starts ascending. */
export function nextSort(current: SortState | null, key: string): SortState {
  if (current?.key === key) return { key, order: current.order === "asc" ? "desc" : "asc" };
  return { key, order: "asc" };
}

export function sortRows<T extends object>(rows: readonly T[], sort: SortState | null): T[] {
  if (!sort) return [...rows];
  const direction = sort.order === "asc" ? 1 : -1;
  return [...rows].sort((a, b) => {
    const left = (a as Record<string, unknown>)[sort.key];
    const right = (b as Record<string, unknown>)[sort.key];
    if (typeof left === "number" && typeof right === "number") return (left - right) * direction;
    return (
      String(left ?? "").localeCompare(String(right ?? ""), "en", { numeric: true }) * direction
    );
  });
}

export function pageCount(total: number, pageSize: number) {
  return Math.max(1, Math.ceil(total / pageSize));
}

/** A page past the end (after a delete or a new filter) shows the last page. */
export function paginate<T>(rows: readonly T[], page: number, pageSize: number) {
  const current = Math.min(Math.max(1, page), pageCount(rows.length, pageSize));
  return { page: current, rows: rows.slice((current - 1) * pageSize, current * pageSize) };
}
