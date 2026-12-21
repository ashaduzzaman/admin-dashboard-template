import type { ChecklistItem, ChecklistSection } from "@/lib/checklist";

export const newItem = (): ChecklistItem => ({
  id: crypto.randomUUID(),
  label: "",
  type: "pass",
  required: true,
});

export const newSection = (title: string): ChecklistSection => ({
  id: crypto.randomUUID(),
  title,
  items: [newItem()],
});
