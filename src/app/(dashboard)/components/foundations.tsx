import { cn } from "@/lib/utils";
import { Demo, Section } from "./demo";

// Whole class names, so Tailwind can find them.
const COLOURS = [
  ["background", "bg-background"],
  ["card", "bg-card"],
  ["muted", "bg-muted"],
  ["primary", "bg-primary"],
  ["secondary", "bg-secondary"],
  ["success", "bg-success"],
  ["warning", "bg-warning"],
  ["danger", "bg-danger"],
  ["chart-1", "bg-chart-1"],
  ["chart-2", "bg-chart-2"],
  ["chart-3", "bg-chart-3"],
  ["chart-4", "bg-chart-4"],
  ["chart-5", "bg-chart-5"],
];

export function Foundations() {
  return (
    <Section id="colours" title="Colours and type">
      <Demo title="Colour tokens" wide>
        {COLOURS.map(([name, className]) => (
          <figure key={name} className="flex w-24 flex-col gap-1">
            <span className={cn("h-12 rounded-lg border", className)} />
            <figcaption className="text-xs text-muted-foreground">{name}</figcaption>
          </figure>
        ))}
      </Demo>
      <Demo title="Type" wide className="flex-col items-start">
        <p className="text-3xl font-extrabold tracking-tight">Page title</p>
        <p className="text-lg font-bold">Section title</p>
        <p className="text-sm">
          Body text in Inter, with{" "}
          <a href="#colours" className="font-medium text-primary-text underline underline-offset-4">
            a link
          </a>{" "}
          and <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs">inline code</code>.
        </p>
        <p className="text-sm text-muted-foreground">Secondary text.</p>
        <p className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">
          Overline
        </p>
      </Demo>
    </Section>
  );
}
