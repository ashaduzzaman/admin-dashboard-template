"use client";

import { useState } from "react";
import { FormDialog } from "@/components/data/form-dialog";
import { SelectMenu } from "@/components/data/select-menu";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { toast } from "@/components/ui/toast";
import { roleStore } from "@/data/roles";
import { type User, userStore } from "@/data/users";
import { useStore } from "@/hooks/use-store";
import { nextId } from "@/lib/store";
import { isEmail } from "@/lib/validation";

/** Invites a new user, or edits `user`. Mount it to open it. */
export function UserDialog({ user, onClose }: { user: User | null; onClose: () => void }) {
  const roles = useStore(roleStore);
  const [name, setName] = useState(user?.name ?? "");
  const [email, setEmail] = useState(user?.email ?? "");
  const [role, setRole] = useState(user?.role ?? "Viewer");
  const [errors, setErrors] = useState<{ name?: string; email?: string }>({});

  function save() {
    const found: typeof errors = {};
    const address = email.trim().toLowerCase();
    if (!name.trim()) found.name = "Enter a name.";
    if (!isEmail(address)) found.email = "Enter a valid email address.";
    else if (userStore.get().some((u) => u.email === address && u.id !== user?.id))
      found.email = "Someone already uses this address.";
    setErrors(found);
    if (found.name || found.email) return;

    const values = { name: name.trim(), email: address, role };
    if (user) userStore.update(user.id, values);
    else {
      userStore.add({
        id: nextId(userStore.get(), "u-"),
        status: "Invited",
        lastActive: "",
        ...values,
      });
    }
    toast.add({ title: user ? "Changes saved" : `Invitation sent to ${address}`, type: "success" });
    onClose();
  }

  return (
    <FormDialog
      open
      onOpenChange={(open) => !open && onClose()}
      title={user ? "Edit user" : "Invite user"}
      description={user ? undefined : "They will get an email with a link to join."}
      submitLabel={user ? "Save changes" : "Send invitation"}
      onSubmit={save}
    >
      <Field data-invalid={Boolean(errors.name)}>
        <FieldLabel htmlFor="user-name">Full name</FieldLabel>
        <Input
          id="user-name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          aria-invalid={Boolean(errors.name)}
        />
        <FieldError>{errors.name}</FieldError>
      </Field>
      <Field data-invalid={Boolean(errors.email)}>
        <FieldLabel htmlFor="user-email">Email</FieldLabel>
        <Input
          id="user-email"
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          aria-invalid={Boolean(errors.email)}
        />
        <FieldError>{errors.email}</FieldError>
      </Field>
      <Field>
        <FieldLabel htmlFor="user-role">Role</FieldLabel>
        <SelectMenu
          id="user-role"
          value={role}
          onChange={setRole}
          options={roles.map((entry) => ({ value: entry.name, label: entry.name }))}
          className="w-full"
        />
      </Field>
    </FormDialog>
  );
}
