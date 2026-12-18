// The state of a certificate on a given day. Pure functions, so they are tested.
import type { CellStatus } from "./matrix";
import { addDays } from "./period";

/** Certificates ending within this many days are "due soon". */
export const DUE_SOON_DAYS = 30;

export interface Certificate {
  /** "<person>:<requirement>", the same key the matrix uses. */
  id: string;
  /** "expires" has an end date; "none" never ends; "once" only has to be done once. */
  kind: "expires" | "none" | "once";
  /** "yyyy-mm-dd", for "expires". */
  expires?: string;
}

export function certificateStatus(certificate: Certificate, today: string): CellStatus {
  if (certificate.kind === "none") return "no-expiry";
  if (certificate.kind === "once") return "completed";
  const end = certificate.expires ?? "";
  if (end < today) return "expired";
  return end <= addDays(today, DUE_SOON_DAYS) ? "due-soon" : "ok";
}
