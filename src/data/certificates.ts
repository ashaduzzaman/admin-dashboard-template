// Invented training records: who holds which certificate. A missing pair shows "N/A".
import type { Certificate } from "@/lib/certificates";
import { cellKey, type MatrixPerson, type MatrixRequirement } from "@/lib/matrix";
import { createStore } from "@/lib/store";
import { daysAgo } from "./demo";
import { userStore } from "./users";

export const requirements: MatrixRequirement[] = [
  { id: "induction", name: "Company induction" },
  { id: "fire", name: "Fire safety" },
  { id: "first-aid", name: "First aid" },
  { id: "privacy", name: "Data protection" },
  { id: "security", name: "Security awareness" },
  { id: "conduct", name: "Code of conduct" },
  { id: "height", name: "Working at height" },
];

export const people: MatrixPerson[] = userStore
  .initial()
  .filter((user) => user.status === "Active")
  .map((user, index) => ({ id: user.id, name: user.name, code: `EMP-${101 + index}` }));

// One row per requirement, one entry per person, in the order above.
// A number is days until the certificate ends (negative: it already has).
type Entry = number | "none" | "once" | null;
const grid: Record<string, Entry[]> = {
  induction: ["once", "once", "once", "once", "once", "once", "once", "once", "once", "once"],
  fire: [210, 12, 300, 154, 88, 240, 19, 320, 176, 96],
  "first-aid": [95, null, -6, null, 140, null, null, 27, null, null],
  privacy: [180, 180, 45, 200, 9, 133, 260, 75, 310, 62],
  security: [120, 66, 120, 3, 190, 120, 120, -15, 120, 230],
  conduct: ["none", "none", "none", "none", "none", "none", "none", "none", "none", "none"],
  height: [null, null, null, 124, null, 410, null, null, 365, null],
};

const record = (personId: string, requirementId: string, entry: Entry): Certificate[] => {
  if (entry === null) return [];
  const id = cellKey(personId, requirementId);
  if (entry === "none" || entry === "once") return [{ id, kind: entry }];
  return [{ id, kind: "expires", expires: daysAgo(-entry) }];
};

export const certificateStore = createStore<Certificate>(
  requirements.flatMap((requirement) =>
    people.flatMap((person, index) =>
      record(person.id, requirement.id, grid[requirement.id]![index] ?? null),
    ),
  ),
);
