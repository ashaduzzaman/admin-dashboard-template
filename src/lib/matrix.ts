// Search and status filter for a people-by-requirement status matrix.
// Pure functions, so they are tested without React.

export type CellStatus = "ok" | "due-soon" | "expired" | "no-expiry" | "completed";
export type StatusFilterValue = CellStatus | "na";

export const STATUS_LABELS: Record<StatusFilterValue, string> = {
  ok: "OK",
  "due-soon": "Due soon",
  expired: "Expired",
  "no-expiry": "No expiry",
  completed: "Completed",
  na: "N/A",
};

export interface MatrixPerson {
  id: string;
  name: string;
  code: string;
}

export interface MatrixRequirement {
  id: string;
  name: string;
}

export interface MatrixCell {
  status: CellStatus;
  note?: string;
}

/** Cells are keyed by person and requirement; a missing key means "N/A". */
export type MatrixCells = ReadonlyMap<string, MatrixCell>;

export function cellKey(personId: string, requirementId: string) {
  return `${personId}:${requirementId}`;
}

export function matchesStatus(cell: MatrixCell | undefined, filter: StatusFilterValue | null) {
  if (filter === null) return true;
  if (!cell) return filter === "na";
  return cell.status === filter;
}

function normalize(text: string) {
  return text.trim().toLowerCase().replace(/\s+/g, " ");
}

/**
 * One search box for both axes. A query that matches only people narrows the
 * columns, one that matches only requirements narrows the rows, one that matches
 * both narrows both, and one that matches neither shows nothing.
 */
export function filterMatrix<P extends MatrixPerson, R extends MatrixRequirement>(
  people: P[],
  requirements: R[],
  query: string,
) {
  const q = normalize(query);
  if (!q) return { people, requirements };

  const matchedPeople = people.filter((p) => normalize(`${p.name} ${p.code}`).includes(q));
  const matchedRequirements = requirements.filter((r) => normalize(r.name).includes(q));
  if (matchedPeople.length === 0 && matchedRequirements.length === 0) {
    return { people: [] as P[], requirements: [] as R[] };
  }
  return {
    people: matchedPeople.length > 0 ? matchedPeople : people,
    requirements: matchedRequirements.length > 0 ? matchedRequirements : requirements,
  };
}

/** Keeps only the people and requirements that have at least one cell in that state. */
export function filterByStatus<P extends MatrixPerson, R extends MatrixRequirement>(
  people: P[],
  requirements: R[],
  cells: MatrixCells,
  filter: StatusFilterValue | null,
) {
  if (filter === null) return { people, requirements };
  const personIds = new Set<string>();
  const requirementIds = new Set<string>();
  for (const person of people) {
    for (const requirement of requirements) {
      if (matchesStatus(cells.get(cellKey(person.id, requirement.id)), filter)) {
        personIds.add(person.id);
        requirementIds.add(requirement.id);
      }
    }
  }
  return {
    people: people.filter((p) => personIds.has(p.id)),
    requirements: requirements.filter((r) => requirementIds.has(r.id)),
  };
}
