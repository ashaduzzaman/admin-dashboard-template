"use client";

import { useState } from "react";
import { PageHeader } from "@/components/data/page-header";
import { SelectMenu } from "@/components/data/select-menu";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { submissionStore, templateStore } from "@/data/checklists";
import { useStore } from "@/hooks/use-store";
import { templateItems } from "@/lib/checklist";
import { ChecklistForm } from "./checklist-form";
import { SubmissionList } from "./submission-list";

export function ChecklistView() {
  // A template still being built has no items and cannot be filled in.
  const templates = useStore(templateStore).filter((entry) => templateItems(entry).length > 0);
  const submissions = useStore(submissionStore);
  const [templateId, setTemplateId] = useState("tpl-1");
  const [tab, setTab] = useState("fill");
  const template = templates.find((entry) => entry.id === templateId) ?? templates[0];

  const openProblems = submissions
    .flatMap((submission) => submission.problems)
    .filter((problem) => !problem.resolved).length;

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-6">
      <PageHeader title="Checklist" description="Answer every item, then send it in" />
      <Tabs value={tab} onValueChange={(value) => setTab(String(value))} className="gap-4">
        <TabsList className="w-full sm:w-fit">
          <TabsTrigger value="fill" className="px-4">
            Fill in
          </TabsTrigger>
          <TabsTrigger value="sent" className="px-4">
            Submissions
            {openProblems > 0 && <Badge variant="warning">{openProblems} open</Badge>}
          </TabsTrigger>
        </TabsList>
        {/* Kept mounted, so half-filled answers survive a look at the other tab. */}
        <TabsContent value="fill" keepMounted className="flex flex-col gap-4">
          {template ? (
            <>
              <SelectMenu
                label="Checklist"
                value={template.id}
                onChange={setTemplateId}
                options={templates.map((entry) => ({ value: entry.id, label: entry.name }))}
                className="w-full sm:w-72"
              />
              <ChecklistForm
                key={template.id}
                template={template}
                onSubmitted={() => setTab("sent")}
              />
            </>
          ) : (
            <p className="text-sm text-muted-foreground">
              There is no checklist yet. Make one in the form builder.
            </p>
          )}
        </TabsContent>
        <TabsContent value="sent">
          <SubmissionList submissions={submissions} />
        </TabsContent>
      </Tabs>
    </div>
  );
}
