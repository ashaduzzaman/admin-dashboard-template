// Invented checklist templates and what people sent in. Two problems are open.
import type { ChecklistItem, ChecklistTemplate } from "@/lib/checklist";
import { createStore } from "@/lib/store";
import { daysAgo } from "./demo";

const pass = (id: string, label: string): ChecklistItem => ({
  id,
  label,
  type: "pass",
  required: true,
});

export const templateStore = createStore<ChecklistTemplate>([
  {
    id: "tpl-1",
    name: "Opening checklist",
    sections: [
      {
        id: "tpl-1-front",
        title: "Front of house",
        items: [
          pass("open-doors", "Doors unlocked and exits clear"),
          pass("open-lights", "Lights and exit signs working"),
          pass("open-desk", "Reception desk tidy"),
        ],
      },
      {
        id: "tpl-1-back",
        title: "Back office",
        items: [
          pass("open-alarm", "Alarm switched off and reset"),
          { id: "open-temp", label: "Fridge temperature (°C)", type: "number", required: true },
          { id: "open-notes", label: "Anything to pass on?", type: "text", required: false },
        ],
      },
    ],
  },
  {
    id: "tpl-2",
    name: "Safety walk",
    sections: [
      {
        id: "tpl-2-all",
        title: "Whole floor",
        items: [
          pass("walk-exits", "Fire exits clear"),
          pass("walk-extinguishers", "Extinguishers in place"),
          pass("walk-kit", "First aid kit stocked"),
          pass("walk-cables", "No trailing cables"),
          { id: "walk-notes", label: "Comments", type: "text", required: false },
        ],
      },
    ],
  },
]);

export interface Problem {
  item: string;
  note: string;
  resolved: boolean;
}

export interface Submission {
  id: string;
  template: string;
  by: string;
  date: string;
  problems: Problem[];
}

export const submissionStore = createStore<Submission>([
  { id: "sub-4", template: "Opening checklist", by: "Jordan Kim", date: daysAgo(0), problems: [] },
  {
    id: "sub-3",
    template: "Safety walk",
    by: "Alex Morgan",
    date: daysAgo(1),
    problems: [{ item: "First aid kit stocked", note: "Plasters have run out.", resolved: false }],
  },
  {
    id: "sub-2",
    template: "Opening checklist",
    by: "Sam Lee",
    date: daysAgo(3),
    problems: [
      {
        item: "Lights and exit signs working",
        note: "The sign by the back door is out.",
        resolved: false,
      },
    ],
  },
  {
    id: "sub-1",
    template: "Safety walk",
    by: "Maria Silva",
    date: daysAgo(6),
    problems: [{ item: "No trailing cables", note: "Extension lead by desk 4.", resolved: true }],
  },
]);
