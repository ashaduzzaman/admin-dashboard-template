// Invented files. They have no contents, so the viewer draws a sample page.
import { createStore } from "@/lib/store";
import { daysAgo } from "./demo";

export const DOCUMENT_CATEGORIES = ["Contracts", "Policies", "Manuals", "Reports"] as const;

export interface StoredDocument {
  id: string;
  name: string;
  category: (typeof DOCUMENT_CATEGORIES)[number];
  size: number;
  /** MIME type. */
  type: string;
  added: string;
  by: string;
  reviewed: boolean;
  /** Set for files picked in this session: an in-memory address of the contents. */
  url?: string;
}

const PDF = "application/pdf";
const SHEET = "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet";

const file = (
  index: number,
  name: string,
  category: StoredDocument["category"],
  size: number,
  ago: number,
  by: string,
  type = PDF,
): StoredDocument => ({
  id: `d-${index}`,
  name,
  category,
  size,
  type,
  added: daysAgo(ago),
  by,
  reviewed: true,
});

export const documentStore = createStore<StoredDocument>([
  file(1, "Supplier agreement.pdf", "Contracts", 482_000, 3, "Maria Silva"),
  file(2, "Office lease renewal.pdf", "Contracts", 1_240_000, 11, "Alex Morgan"),
  file(3, "Data protection policy.pdf", "Policies", 318_000, 18, "Priya Nair"),
  file(4, "Remote work policy.pdf", "Policies", 204_000, 26, "Priya Nair"),
  file(5, "Travel expenses policy.pdf", "Policies", 156_000, 41, "Sam Lee"),
  file(6, "Onboarding handbook.pdf", "Manuals", 3_600_000, 52, "Sam Lee"),
  file(7, "Product setup guide.pdf", "Manuals", 2_150_000, 64, "Chen Wei"),
  file(8, "Brand guidelines.pdf", "Manuals", 5_900_000, 80, "Lucia Rossi"),
  file(9, "Quarterly sales report.pdf", "Reports", 890_000, 9, "Noah Fischer"),
  file(10, "Stock count.xlsx", "Reports", 72_000, 2, "Jordan Kim", SHEET),
  file(11, "Safety audit.pdf", "Reports", 640_000, 33, "Emma Novak"),
  file(12, "Annual review.pdf", "Reports", 1_780_000, 118, "Alex Morgan"),
]);
