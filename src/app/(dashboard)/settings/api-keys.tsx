"use client";

import { CopyIcon, InfoIcon, PlusIcon, Trash2Icon } from "lucide-react";
import { useState } from "react";
import { ConfirmDialog } from "@/components/data/confirm-dialog";
import { type Column, DataTable } from "@/components/data/data-table";
import { FormDialog } from "@/components/data/form-dialog";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { toast } from "@/components/ui/toast";
import { type ApiKey, apiKeyStore } from "@/data/api-keys";
import { daysAgo } from "@/data/demo";
import { useStore } from "@/hooks/use-store";
import { formatDate } from "@/lib/format";
import { nextId } from "@/lib/store";

export function ApiKeys() {
  const keys = useStore(apiKeyStore);
  const [creating, setCreating] = useState(false);
  const [fresh, setFresh] = useState("");
  const [revoking, setRevoking] = useState<ApiKey | null>(null);

  const columns: Column<ApiKey>[] = [
    { key: "name", header: "Name", mobileTitle: true, cell: (key) => <b>{key.name}</b> },
    {
      key: "ending",
      header: "Key",
      cell: (key) => <code className="font-mono text-xs">acme_••••{key.ending}</code>,
    },
    { key: "created", header: "Created", cell: (key) => formatDate(key.created) },
    {
      key: "lastUsed",
      header: "Last used",
      cell: (key) => (key.lastUsed ? formatDate(key.lastUsed) : "Never"),
    },
    {
      key: "actions",
      header: "",
      cell: (key) => (
        <Button variant="soft-destructive" size="sm" onClick={() => setRevoking(key)}>
          <Trash2Icon data-icon="inline-start" />
          Revoke
        </Button>
      ),
    },
  ];

  async function copy() {
    try {
      await navigator.clipboard.writeText(fresh);
      toast.add({ title: "Key copied", type: "success" });
    } catch {
      toast.add({ title: "Copy failed. Select the key and copy it by hand.", type: "error" });
    }
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-muted-foreground">Keys let other programs act for you.</p>
        <Button onClick={() => setCreating(true)}>
          <PlusIcon data-icon="inline-start" />
          New key
        </Button>
      </div>

      {fresh && (
        <Alert variant="success">
          <InfoIcon />
          <AlertTitle>Copy your new key now. It is not shown again.</AlertTitle>
          <AlertDescription>
            <code className="font-mono break-all">{fresh}</code>
            <span className="mt-2 flex flex-wrap gap-2">
              <Button variant="outline" size="sm" onClick={copy}>
                <CopyIcon data-icon="inline-start" />
                Copy
              </Button>
              <Button variant="ghost" size="sm" onClick={() => setFresh("")}>
                Done
              </Button>
            </span>
          </AlertDescription>
        </Alert>
      )}

      <DataTable
        caption="API keys"
        columns={columns}
        rows={keys}
        getRowId={(key) => key.id}
        emptyTitle="No API keys"
        emptyDescription="Create one to connect another program."
      />

      {creating && <NewKeyDialog onClose={() => setCreating(false)} onCreated={setFresh} />}
      <ConfirmDialog
        open={revoking !== null}
        onOpenChange={(open) => !open && setRevoking(null)}
        title={`Revoke the ${revoking?.name} key?`}
        description="Anything still using it stops working at once."
        confirmLabel="Revoke key"
        tone="destructive"
        onConfirm={() => {
          if (!revoking) return;
          apiKeyStore.remove(revoking.id);
          toast.add({ title: "Key revoked", type: "success" });
          setRevoking(null);
        }}
      />
    </div>
  );
}

function NewKeyDialog({
  onClose,
  onCreated,
}: {
  onClose: () => void;
  onCreated: (secret: string) => void;
}) {
  const [name, setName] = useState("");
  const [error, setError] = useState("");

  function create() {
    if (!name.trim()) return setError("Give the key a name.");
    // A real key comes from the server; this one is only for show.
    const secret = `acme_${crypto.randomUUID().replace(/-/g, "")}`;
    apiKeyStore.add({
      id: nextId(apiKeyStore.get(), "k-"),
      name: name.trim(),
      ending: secret.slice(-4),
      created: daysAgo(0),
      lastUsed: "",
    });
    onCreated(secret);
    onClose();
  }

  return (
    <FormDialog
      open
      onOpenChange={(open) => !open && onClose()}
      title="New API key"
      submitLabel="Create key"
      onSubmit={create}
    >
      <Field data-invalid={Boolean(error)}>
        <FieldLabel htmlFor="key-name">Name</FieldLabel>
        <Input
          id="key-name"
          placeholder="What will use it?"
          value={name}
          onChange={(event) => setName(event.target.value)}
          aria-invalid={Boolean(error)}
        />
        <FieldError>{error}</FieldError>
      </Field>
    </FormDialog>
  );
}
