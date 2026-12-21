"use client";

import { ArrowDownIcon, ArrowUpIcon, PlusIcon, Trash2Icon } from "lucide-react";
import { SelectMenu } from "@/components/data/select-menu";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import {
  ANSWER_TYPE_LABELS,
  type AnswerType,
  type ChecklistItem,
  type ChecklistSection,
  moveEntry,
} from "@/lib/checklist";
import { newItem } from "./template-edits";

const TYPES = Object.entries(ANSWER_TYPE_LABELS).map(([value, label]) => ({ value, label }));

interface SectionEditorProps {
  section: ChecklistSection;
  first: boolean;
  last: boolean;
  onChange: (section: ChecklistSection) => void;
  onMove: (delta: number) => void;
  onRemove: () => void;
}

export function SectionEditor({
  section,
  first,
  last,
  onChange,
  onMove,
  onRemove,
}: SectionEditorProps) {
  const setItems = (items: ChecklistItem[]) => onChange({ ...section, items });
  const setItem = (id: string, changes: Partial<ChecklistItem>) =>
    setItems(section.items.map((item) => (item.id === id ? { ...item, ...changes } : item)));
  const name = section.title || "untitled section";

  return (
    <Card size="sm">
      <CardContent className="flex flex-col gap-3">
        <div className="flex items-center gap-1">
          <Input
            aria-label="Section title"
            value={section.title}
            placeholder="Section title"
            onChange={(event) => onChange({ ...section, title: event.target.value })}
            className="mr-1 min-w-0 flex-1 font-semibold"
          />
          <MoveButtons name={name} first={first} last={last} onMove={onMove} />
          <Button variant="ghost" size="icon" aria-label={`Delete ${name}`} onClick={onRemove}>
            <Trash2Icon />
          </Button>
        </div>

        <ol className="flex flex-col gap-2">
          {section.items.map((item, index) => {
            const itemName = item.label || `item ${index + 1}`;
            return (
              <li key={item.id} className="flex flex-col gap-2 rounded-lg border p-3">
                <Input
                  aria-label={`Question ${index + 1} of ${name}`}
                  value={item.label}
                  placeholder="What should be checked?"
                  onChange={(event) => setItem(item.id, { label: event.target.value })}
                />
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                  <SelectMenu
                    label={`Answer type of ${itemName}`}
                    value={item.type}
                    onChange={(type) => setItem(item.id, { type: type as AnswerType })}
                    options={TYPES}
                    className="w-40"
                  />
                  <Label className="flex items-center gap-2">
                    <Switch
                      checked={item.required}
                      onCheckedChange={(required) => setItem(item.id, { required })}
                    />
                    Required
                  </Label>
                  <div className="ml-auto flex gap-1">
                    <MoveButtons
                      name={itemName}
                      first={index === 0}
                      last={index === section.items.length - 1}
                      onMove={(delta) => setItems(moveEntry(section.items, index, delta))}
                    />
                    <Button
                      variant="ghost"
                      size="icon"
                      aria-label={`Delete ${itemName}`}
                      onClick={() =>
                        setItems(section.items.filter((other) => other.id !== item.id))
                      }
                    >
                      <Trash2Icon />
                    </Button>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>

        <Button
          variant="ghost"
          className="self-start"
          onClick={() => setItems([...section.items, newItem()])}
        >
          <PlusIcon data-icon="inline-start" />
          Add item
        </Button>
      </CardContent>
    </Card>
  );
}

function MoveButtons({
  name,
  first,
  last,
  onMove,
}: {
  name: string;
  first: boolean;
  last: boolean;
  onMove: (delta: number) => void;
}) {
  return (
    <>
      <Button
        variant="ghost"
        size="icon"
        aria-label={`Move ${name} up`}
        disabled={first}
        onClick={() => onMove(-1)}
      >
        <ArrowUpIcon />
      </Button>
      <Button
        variant="ghost"
        size="icon"
        aria-label={`Move ${name} down`}
        disabled={last}
        onClick={() => onMove(1)}
      >
        <ArrowDownIcon />
      </Button>
    </>
  );
}
