"use client";

import { PlusIcon, Trash2Icon } from "lucide-react";
import { useState } from "react";
import { ConfirmDialog } from "@/components/data/confirm-dialog";
import { PageHeader } from "@/components/data/page-header";
import { SelectMenu } from "@/components/data/select-menu";
import { Button } from "@/components/ui/button";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { toast } from "@/components/ui/toast";
import { templateStore } from "@/data/checklists";
import { useStore } from "@/hooks/use-store";
import { type ChecklistTemplate, moveEntry, templateError } from "@/lib/checklist";
import { SectionEditor } from "./section-editor";
import { newSection } from "./template-edits";

export function BuilderView() {
  const templates = useStore(templateStore);
  const [selectedId, setSelectedId] = useState("tpl-1");
  // Unsaved work by template, so switching between them loses nothing.
  const [drafts, setDrafts] = useState<Record<string, ChecklistTemplate>>({});
  const [deleting, setDeleting] = useState(false);

  const saved = templates.find((entry) => entry.id === selectedId) ?? templates[0]!;
  const draft = drafts[saved.id] ?? saved;
  const dirty = JSON.stringify(draft) !== JSON.stringify(saved);

  const edit = (changes: Partial<ChecklistTemplate>) =>
    setDrafts((current) => ({ ...current, [saved.id]: { ...draft, ...changes } }));

  const discard = () =>
    setDrafts((current) => {
      const next = { ...current };
      delete next[saved.id];
      return next;
    });

  function save() {
    const error = templateError(draft);
    if (error) {
      toast.add({ title: error, type: "error" });
      return;
    }
    templateStore.update(saved.id, draft);
    discard();
    toast.add({ title: `${draft.name} saved`, type: "success" });
  }

  function create() {
    const id = crypto.randomUUID();
    templateStore.add({ id, name: "Untitled checklist", sections: [newSection("Section 1")] });
    setSelectedId(id);
  }

  function remove() {
    templateStore.remove(saved.id);
    discard();
    setSelectedId(templates.find((entry) => entry.id !== saved.id)!.id);
    setDeleting(false);
    toast.add({ title: `${saved.name} deleted`, type: "success" });
  }

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-4">
      <PageHeader
        title="Form builder"
        description="Shape the checklists people fill in"
        actions={
          <Button onClick={create}>
            <PlusIcon data-icon="inline-start" />
            New checklist
          </Button>
        }
      />

      <div className="flex items-center gap-2">
        <SelectMenu
          label="Checklist to edit"
          value={saved.id}
          onChange={setSelectedId}
          options={templates.map((entry) => ({ value: entry.id, label: entry.name }))}
          className="min-w-0 flex-1 sm:w-72 sm:flex-none"
        />
        <Button
          variant="soft-destructive"
          size="icon"
          aria-label={`Delete ${saved.name}`}
          disabled={templates.length === 1}
          onClick={() => setDeleting(true)}
        >
          <Trash2Icon />
        </Button>
      </div>

      <Field>
        <FieldLabel htmlFor="template-name">Name</FieldLabel>
        <Input
          id="template-name"
          value={draft.name}
          onChange={(event) => edit({ name: event.target.value })}
        />
      </Field>

      {draft.sections.map((section, index) => (
        <SectionEditor
          key={section.id}
          section={section}
          first={index === 0}
          last={index === draft.sections.length - 1}
          onChange={(next) =>
            edit({
              sections: draft.sections.map((entry) => (entry.id === next.id ? next : entry)),
            })
          }
          onMove={(delta) => edit({ sections: moveEntry(draft.sections, index, delta) })}
          onRemove={() =>
            edit({ sections: draft.sections.filter((entry) => entry.id !== section.id) })
          }
        />
      ))}

      <Button
        variant="outline"
        onClick={() =>
          edit({
            sections: [...draft.sections, newSection(`Section ${draft.sections.length + 1}`)],
          })
        }
      >
        <PlusIcon data-icon="inline-start" />
        Add section
      </Button>

      <div className="sticky bottom-24 z-10 flex flex-wrap items-center justify-between gap-3 rounded-xl border bg-card p-3 shadow-lg md:bottom-4">
        <p role="status" className="text-sm text-muted-foreground">
          {dirty ? "Unsaved changes" : "All changes saved"}
        </p>
        <div className="flex gap-2">
          <Button variant="outline" disabled={!dirty} onClick={discard}>
            Discard
          </Button>
          <Button disabled={!dirty} onClick={save}>
            Save
          </Button>
        </div>
      </div>

      <ConfirmDialog
        open={deleting}
        onOpenChange={setDeleting}
        title={`Delete ${saved.name}?`}
        description="What was already submitted is kept."
        confirmLabel="Delete checklist"
        tone="destructive"
        onConfirm={remove}
      />
    </div>
  );
}
