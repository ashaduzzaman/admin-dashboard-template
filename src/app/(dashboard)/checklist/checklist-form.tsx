"use client";

import { CheckIcon, CircleAlertIcon } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "@/components/ui/toast";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { submissionStore } from "@/data/checklists";
import { DEMO_TODAY } from "@/data/demo";
import { useSession } from "@/hooks/use-session";
import {
  type Answer,
  type Answers,
  checklistProgress,
  type ChecklistItem,
  type ChecklistTemplate,
  templateItems,
} from "@/lib/checklist";

interface ChecklistFormProps {
  template: ChecklistTemplate;
  onSubmitted: () => void;
}

export function ChecklistForm({ template, onSubmitted }: ChecklistFormProps) {
  const { user } = useSession();
  const [answers, setAnswers] = useState<Answers>({});
  const progress = checklistProgress(template, answers);

  const answer = (id: string, next: Answer) =>
    setAnswers((current) => ({ ...current, [id]: next }));

  function markAllOk() {
    setAnswers((current) => {
      const next = { ...current };
      for (const item of templateItems(template)) {
        if (item.type === "pass" && !next[item.id]?.result) next[item.id] = { result: "ok" };
      }
      return next;
    });
  }

  function submit() {
    const problems = templateItems(template)
      .filter((item) => answers[item.id]?.result === "problem")
      .map((item) => ({ item: item.label, note: answers[item.id]!.note!.trim(), resolved: false }));
    submissionStore.add({
      id: crypto.randomUUID(),
      template: template.name,
      by: user?.name ?? "You",
      date: DEMO_TODAY,
      problems,
    });
    toast.add({ title: `${template.name} submitted`, type: "success" });
    setAnswers({});
    onSubmitted();
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-3">
        <Progress value={progress.percent} aria-label="Answered" className="flex-1" />
        <span className="shrink-0 text-sm text-muted-foreground tabular-nums">
          {progress.answered} of {progress.total}
        </span>
        <Button variant="outline" size="sm" onClick={markAllOk}>
          <CheckIcon data-icon="inline-start" />
          All OK
        </Button>
      </div>

      {template.sections.map((section) => (
        <Card key={section.id} size="sm">
          <CardHeader>
            <CardTitle>
              <h2>{section.title}</h2>
            </CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col divide-y">
            {section.items.map((item) => (
              <Item
                key={item.id}
                item={item}
                answer={answers[item.id] ?? {}}
                onChange={(next) => answer(item.id, next)}
              />
            ))}
          </CardContent>
        </Card>
      ))}

      {/* Stays in reach while scrolling, above the phone's bottom bar. */}
      <div className="sticky bottom-24 z-10 rounded-xl border bg-card p-3 shadow-lg md:bottom-4">
        <Button size="lg" className="w-full" disabled={!progress.ready} onClick={submit}>
          {progress.label}
        </Button>
      </div>
    </div>
  );
}

function Item({
  item,
  answer,
  onChange,
}: {
  item: ChecklistItem;
  answer: Answer;
  onChange: (answer: Answer) => void;
}) {
  const id = `item-${item.id}`;
  const label = (
    <>
      {item.label}
      {!item.required && <span className="text-muted-foreground"> (optional)</span>}
    </>
  );

  if (item.type !== "pass") {
    const Control = item.type === "number" ? Input : Textarea;
    return (
      <div className="flex flex-col gap-2 py-3 first:pt-0 last:pb-0">
        <label htmlFor={id} className="text-sm font-medium">
          {label}
        </label>
        <Control
          id={id}
          {...(item.type === "number" ? { type: "number", inputMode: "decimal" as const } : {})}
          className={item.type === "number" ? "sm:w-40" : "min-h-16"}
          value={answer.value ?? ""}
          onChange={(event) => onChange({ value: event.target.value })}
        />
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-2 py-3 first:pt-0 last:pb-0">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <p id={id} className="text-sm font-medium">
          {label}
        </p>
        <ToggleGroup
          aria-labelledby={id}
          variant="outline"
          value={answer.result ? [answer.result] : []}
          onValueChange={(value) =>
            onChange({ result: value[0] as Answer["result"], note: answer.note })
          }
          className="w-full shrink-0 sm:w-auto"
        >
          <ToggleGroupItem
            value="ok"
            size="lg"
            className="flex-1 aria-pressed:bg-success aria-pressed:text-success-foreground sm:w-28"
          >
            <CheckIcon data-icon="inline-start" />
            OK
          </ToggleGroupItem>
          <ToggleGroupItem
            value="problem"
            size="lg"
            className="flex-1 aria-pressed:bg-danger aria-pressed:text-danger-foreground sm:w-28"
          >
            <CircleAlertIcon data-icon="inline-start" />
            Problem
          </ToggleGroupItem>
        </ToggleGroup>
      </div>
      {answer.result === "problem" && (
        <Textarea
          aria-label={`What is wrong with: ${item.label}`}
          placeholder="What is wrong? Needed before you can submit."
          className="min-h-16"
          value={answer.note ?? ""}
          onChange={(event) => onChange({ result: "problem", note: event.target.value })}
        />
      )}
    </div>
  );
}
