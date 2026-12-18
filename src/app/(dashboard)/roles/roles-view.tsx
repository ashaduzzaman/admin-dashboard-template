"use client";

import { LockIcon, PlusIcon, Trash2Icon } from "lucide-react";
import { useState } from "react";
import { ConfirmDialog } from "@/components/data/confirm-dialog";
import { FormDialog } from "@/components/data/form-dialog";
import { PageHeader } from "@/components/data/page-header";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "@/components/ui/toast";
import { type Role, roleStore } from "@/data/roles";
import { userStore } from "@/data/users";
import { useStore } from "@/hooks/use-store";
import { nextId } from "@/lib/store";
import { cn } from "@/lib/utils";
import { PermissionGrid } from "./permission-grid";

export function RolesView() {
  const roles = useStore(roleStore);
  const users = useStore(userStore);
  const [selectedId, setSelectedId] = useState("r-2");
  const [creating, setCreating] = useState(false);
  const [deleting, setDeleting] = useState<Role | null>(null);
  const selected = roles.find((role) => role.id === selectedId) ?? roles[0]!;
  const members = (role: Role) => users.filter((user) => user.role === role.name).length;

  return (
    <>
      <PageHeader
        title="Roles"
        description="Bundles of permissions you give to users"
        actions={
          <Button onClick={() => setCreating(true)}>
            <PlusIcon data-icon="inline-start" />
            New role
          </Button>
        }
      />

      <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-[18rem_1fr]">
        <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-1">
          {roles.map((role) => (
            <li key={role.id}>
              <button
                type="button"
                aria-pressed={role.id === selected.id}
                onClick={() => setSelectedId(role.id)}
                className={cn(
                  "flex h-full w-full flex-col gap-1 rounded-xl border bg-card p-4 text-left transition-colors hover:border-primary-text",
                  role.id === selected.id && "border-primary-text",
                )}
              >
                <span className="flex items-center justify-between gap-2 font-semibold">
                  {role.name}
                  {role.locked && (
                    <LockIcon className="size-4 text-muted-foreground" aria-label="Built in" />
                  )}
                </span>
                <span className="text-sm text-muted-foreground">{role.description}</span>
                <span className="text-xs text-muted-foreground">
                  {members(role)} {members(role) === 1 ? "member" : "members"} ·{" "}
                  {role.permissions.length} permissions
                </span>
              </button>
            </li>
          ))}
        </ul>

        {/* The key starts the grid again from the saved values when the role changes. */}
        <Card key={selected.id} className="gap-4 px-4 py-4 sm:px-5">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h2 className="text-lg font-bold">{selected.name}</h2>
              <p className="text-sm text-muted-foreground">
                {selected.locked
                  ? "This built-in role always has every permission."
                  : "Tick what members of this role may do, then save."}
              </p>
            </div>
            {!selected.locked && (
              <Button variant="soft-destructive" size="sm" onClick={() => setDeleting(selected)}>
                <Trash2Icon data-icon="inline-start" />
                Delete role
              </Button>
            )}
          </div>
          <PermissionGrid role={selected} />
        </Card>
      </div>

      {creating && (
        <NewRoleDialog onClose={() => setCreating(false)} onCreated={(id) => setSelectedId(id)} />
      )}

      <ConfirmDialog
        open={deleting !== null}
        onOpenChange={(open) => !open && setDeleting(null)}
        title={`Delete the ${deleting?.name} role?`}
        description="Members keep their accounts and become Viewers."
        confirmLabel="Delete role"
        tone="destructive"
        onConfirm={() => {
          if (!deleting) return;
          for (const user of userStore.get()) {
            if (user.role === deleting.name) userStore.update(user.id, { role: "Viewer" });
          }
          roleStore.remove(deleting.id);
          toast.add({ title: `${deleting.name} role deleted`, type: "success" });
          setDeleting(null);
        }}
      />
    </>
  );
}

function NewRoleDialog({
  onClose,
  onCreated,
}: {
  onClose: () => void;
  onCreated: (id: string) => void;
}) {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");

  function create() {
    const trimmed = name.trim();
    if (!trimmed) return setError("Enter a name.");
    if (roleStore.get().some((role) => role.name.toLowerCase() === trimmed.toLowerCase())) {
      return setError("A role with this name already exists.");
    }
    const id = nextId(roleStore.get(), "r-");
    // New roles go to the end of the list, after the built-in ones.
    roleStore.add({ id, name: trimmed, description: description.trim(), permissions: [] });
    onCreated(id);
    toast.add({ title: `${trimmed} role created`, type: "success" });
    onClose();
  }

  return (
    <FormDialog
      open
      onOpenChange={(open) => !open && onClose()}
      title="New role"
      submitLabel="Create role"
      onSubmit={create}
    >
      <Field data-invalid={Boolean(error)}>
        <FieldLabel htmlFor="role-name">Name</FieldLabel>
        <Input
          id="role-name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          aria-invalid={Boolean(error)}
        />
        <FieldError>{error}</FieldError>
      </Field>
      <Field>
        <FieldLabel htmlFor="role-description">Description</FieldLabel>
        <Textarea
          id="role-description"
          value={description}
          onChange={(event) => setDescription(event.target.value)}
        />
      </Field>
    </FormDialog>
  );
}
