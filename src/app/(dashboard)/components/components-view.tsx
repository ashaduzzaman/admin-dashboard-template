import { PageHeader } from "@/components/data/page-header";
import { Actions } from "./actions";
import { DataDisplay } from "./data-display";
import { Feedback } from "./feedback";
import { Forms } from "./forms";
import { Foundations } from "./foundations";
import { Overlays } from "./overlays";

const SECTIONS = [
  ["colours", "Colours and type"],
  ["actions", "Actions"],
  ["forms", "Forms"],
  ["feedback", "Feedback"],
  ["overlays", "Overlays"],
  ["data", "Data and navigation"],
];

export function ComponentsView() {
  return (
    <>
      <PageHeader title="Components" description="Every building block of the template" />
      <nav aria-label="On this page" className="flex flex-wrap gap-2">
        {SECTIONS.map(([id, title]) => (
          <a
            key={id}
            href={`#${id}`}
            className="rounded-lg border bg-card px-3 py-2 text-sm font-medium text-muted-foreground hover:bg-muted hover:text-foreground"
          >
            {title}
          </a>
        ))}
      </nav>
      <Foundations />
      <Actions />
      <Forms />
      <Feedback />
      <Overlays />
      <DataDisplay />
    </>
  );
}
