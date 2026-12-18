// Checklist templates and what still stands between an answer sheet and "Submit".
// Pure functions, so they are tested.

export type AnswerType = "pass" | "number" | "text";

export const ANSWER_TYPE_LABELS: Record<AnswerType, string> = {
  pass: "Pass or fail",
  number: "Number",
  text: "Text",
};

export interface ChecklistItem {
  id: string;
  label: string;
  type: AnswerType;
  required: boolean;
}

export interface ChecklistSection {
  id: string;
  title: string;
  items: ChecklistItem[];
}

export interface ChecklistTemplate {
  id: string;
  name: string;
  sections: ChecklistSection[];
}

export interface Answer {
  result?: "ok" | "problem";
  /** For number and text items. */
  value?: string;
  /** Required with a problem. */
  note?: string;
}

export type Answers = Record<string, Answer>;

export const templateItems = (template: ChecklistTemplate) =>
  template.sections.flatMap((section) => section.items);

const isAnswered = (item: ChecklistItem, answer: Answer | undefined) =>
  item.type === "pass" ? answer?.result !== undefined : Boolean(answer?.value?.trim());

export function checklistProgress(template: ChecklistTemplate, answers: Answers) {
  const items = templateItems(template);
  const answered = items.filter((item) => isAnswered(item, answers[item.id])).length;
  const missing = items.filter((item) => item.required && !isAnswered(item, answers[item.id]));
  const withoutNote = items.filter((item) => {
    const answer = answers[item.id];
    return item.type === "pass" && answer?.result === "problem" && !answer.note?.trim();
  });

  const count = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;
  const label =
    missing.length > 0
      ? `${count(missing.length, "item", "items")} left`
      : withoutNote.length > 0
        ? `Add a note to ${count(withoutNote.length, "problem", "problems")}`
        : "Submit checklist";

  return {
    answered,
    total: items.length,
    percent: items.length === 0 ? 0 : Math.round((answered / items.length) * 100),
    label,
    ready: items.length > 0 && missing.length === 0 && withoutNote.length === 0,
  };
}

/** A copy with the entry at `index` moved by `delta`; unchanged at either end. */
export function moveEntry<T>(list: T[], index: number, delta: number): T[] {
  const to = index + delta;
  if (index < 0 || index >= list.length || to < 0 || to >= list.length) return list;
  const copy = [...list];
  const [entry] = copy.splice(index, 1);
  copy.splice(to, 0, entry!);
  return copy;
}

/** What stops a template from being saved, or null. */
export function templateError(template: ChecklistTemplate) {
  if (!template.name.trim()) return "Give the template a name.";
  if (templateItems(template).length === 0) return "Add at least one item.";
  if (template.sections.some((section) => !section.title.trim())) return "Name every section.";
  if (templateItems(template).some((item) => !item.label.trim())) return "Fill in every item.";
  return null;
}
