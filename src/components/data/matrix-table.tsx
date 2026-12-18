"use client";

import { useState } from "react";
import {
  cellKey,
  type MatrixCells,
  type MatrixPerson,
  type MatrixRequirement,
  matchesStatus,
  type StatusFilterValue,
} from "@/lib/matrix";
import { ColumnResizer } from "./column-resizer";
import { CellStatusChip } from "./status-chip";

const FIRST_COLUMN = 220;
const PERSON_COLUMN = 150;

interface MatrixTableProps {
  people: MatrixPerson[];
  requirements: MatrixRequirement[];
  cells: MatrixCells;
  /** Cells outside this status are left blank. */
  filter: StatusFilterValue | null;
  onSelect?: (person: MatrixPerson, requirement: MatrixRequirement) => void;
  caption: string;
}

/** Requirements down, people across, with a fixed header row and first column. */
export function MatrixTable({
  people,
  requirements,
  cells,
  filter,
  onSelect,
  caption,
}: MatrixTableProps) {
  // Dragged widths live in memory only, so a reload restores the defaults.
  const [widths, setWidths] = useState<Record<string, number>>({});

  const width = (key: string, fallback: number) => widths[key] ?? fallback;
  const setWidth = (key: string, next: number | null) =>
    setWidths((current) => {
      const updated = { ...current };
      if (next === null) delete updated[key];
      else updated[key] = next;
      return updated;
    });

  const first = width("requirement", FIRST_COLUMN);
  const total = first + people.reduce((sum, p) => sum + width(p.id, PERSON_COLUMN), 0);

  return (
    <div className="max-h-[70vh] overflow-auto rounded-xl border bg-card">
      <table
        className="table-fixed border-separate border-spacing-0 text-sm"
        style={{ width: total }}
      >
        <caption className="sr-only">{caption}</caption>
        <colgroup>
          <col style={{ width: first }} />
          {people.map((person) => (
            <col key={person.id} style={{ width: width(person.id, PERSON_COLUMN) }} />
          ))}
        </colgroup>
        <thead>
          <tr>
            <th
              scope="col"
              className="sticky top-0 left-0 z-30 border-r border-b bg-card px-4 py-3 text-left text-xs font-semibold tracking-wide text-muted-foreground uppercase"
            >
              <span className="block truncate">Requirement</span>
              <ColumnResizer
                width={first}
                label="Resize the requirement column"
                onChange={(next) => setWidth("requirement", next)}
                onReset={() => setWidth("requirement", null)}
              />
            </th>
            {people.map((person) => (
              <th
                key={person.id}
                scope="col"
                className="sticky top-0 z-20 border-r border-b bg-card px-4 py-3 text-center last:border-r-0"
              >
                <p title={person.name} className="truncate font-semibold">
                  {person.name}
                </p>
                <p className="truncate font-mono text-xs font-normal text-muted-foreground">
                  {person.code}
                </p>
                <ColumnResizer
                  width={width(person.id, PERSON_COLUMN)}
                  label={`Resize the column of ${person.name}`}
                  onChange={(next) => setWidth(person.id, next)}
                  onReset={() => setWidth(person.id, null)}
                />
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {requirements.map((requirement) => (
            <tr key={requirement.id}>
              <th
                scope="row"
                className="sticky left-0 z-10 border-r border-b bg-card px-4 py-3 text-left font-semibold"
              >
                <span title={requirement.name} className="block truncate">
                  {requirement.name}
                </span>
              </th>
              {people.map((person) => {
                const cell = cells.get(cellKey(person.id, requirement.id));
                const content = cell ? (
                  <span className="flex min-w-0 flex-col items-center gap-0.5">
                    <CellStatusChip status={cell.status} />
                    {cell.note && (
                      <span className="max-w-full truncate text-xs text-muted-foreground">
                        {cell.note}
                      </span>
                    )}
                  </span>
                ) : (
                  <span className="rounded-sm border border-dashed px-2 py-1 text-xs font-medium text-muted-foreground">
                    N/A
                  </span>
                );
                return (
                  <td key={person.id} className="overflow-hidden border-b px-2 py-3 text-center">
                    {matchesStatus(cell, filter) &&
                      (onSelect ? (
                        <button
                          type="button"
                          aria-label={`Edit ${requirement.name} for ${person.name}`}
                          onClick={() => onSelect(person, requirement)}
                          className="inline-flex max-w-full justify-center rounded-md p-1 transition-colors hover:bg-muted"
                        >
                          {content}
                        </button>
                      ) : (
                        <span className="inline-flex max-w-full justify-center">{content}</span>
                      ))}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
