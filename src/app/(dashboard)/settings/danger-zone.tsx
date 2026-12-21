"use client";

import { DownloadIcon, TriangleAlertIcon } from "lucide-react";
import { useState } from "react";
import { FormDialog } from "@/components/data/form-dialog";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { toast } from "@/components/ui/toast";
import { site } from "@/config/site";

export function DangerZone() {
  const [confirming, setConfirming] = useState(false);
  const [typed, setTyped] = useState("");
  const [error, setError] = useState("");

  function close() {
    setConfirming(false);
    setTyped("");
    setError("");
  }

  return (
    <div className="flex max-w-2xl flex-col gap-4">
      <Alert variant="warning">
        <TriangleAlertIcon />
        <AlertTitle>Actions here cannot be undone</AlertTitle>
        <AlertDescription>Export your data before deleting anything.</AlertDescription>
      </Alert>

      <Card className="border-destructive/40">
        <CardContent className="flex flex-col gap-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-semibold">Export data</h2>
              <p className="text-sm text-muted-foreground">Everything as a single archive.</p>
            </div>
            <Button
              variant="outline"
              onClick={() => toast.add({ title: "Export started. We will email you the file." })}
            >
              <DownloadIcon data-icon="inline-start" />
              Export
            </Button>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3 border-t pt-4">
            <div>
              <h2 className="font-semibold">Delete workspace</h2>
              <p className="text-sm text-muted-foreground">
                Removes every user, record and file for good.
              </p>
            </div>
            <Button variant="destructive" onClick={() => setConfirming(true)}>
              Delete workspace
            </Button>
          </div>
        </CardContent>
      </Card>

      <FormDialog
        open={confirming}
        onOpenChange={(open) => !open && close()}
        title="Delete this workspace?"
        description={`Type "${site.name}" to confirm.`}
        submitLabel="Delete for good"
        onSubmit={() => {
          if (typed !== site.name) return setError("The name does not match.");
          close();
          toast.add({ title: "This is a demo, so nothing was deleted." });
        }}
      >
        <Field data-invalid={Boolean(error)}>
          <FieldLabel htmlFor="confirm-name">Workspace name</FieldLabel>
          <Input
            id="confirm-name"
            autoComplete="off"
            value={typed}
            onChange={(event) => setTyped(event.target.value)}
            aria-invalid={Boolean(error)}
          />
          <FieldError>{error}</FieldError>
        </Field>
      </FormDialog>
    </div>
  );
}
