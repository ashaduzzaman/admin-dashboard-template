"use client";

import { useState } from "react";
import { FormDialog } from "@/components/data/form-dialog";
import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldLabel, FieldLegend, FieldSet } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { toast } from "@/components/ui/toast";
import { certificateStore } from "@/data/certificates";
import type { Certificate } from "@/lib/certificates";
import { cellKey, type MatrixPerson, type MatrixRequirement } from "@/lib/matrix";

const KINDS: { value: Certificate["kind"]; label: string }[] = [
  { value: "expires", label: "Ends on a date" },
  { value: "none", label: "Does not expire" },
  { value: "once", label: "Only needed once" },
];

interface CertificateDialogProps {
  person: MatrixPerson;
  requirement: MatrixRequirement;
  /** Missing when the person has no record yet. */
  certificate?: Certificate;
  onClose: () => void;
}

export function CertificateDialog({
  person,
  requirement,
  certificate,
  onClose,
}: CertificateDialogProps) {
  const [kind, setKind] = useState<Certificate["kind"]>(certificate?.kind ?? "expires");
  const [expires, setExpires] = useState(certificate?.expires ?? "");
  const [missing, setMissing] = useState(false);
  const id = cellKey(person.id, requirement.id);

  function save() {
    if (kind === "expires" && !expires) return setMissing(true);
    const next: Certificate = { id, kind, expires: kind === "expires" ? expires : undefined };
    if (certificate) certificateStore.update(id, next);
    else certificateStore.add(next);
    toast.add({ title: `${requirement.name} saved for ${person.name}`, type: "success" });
    onClose();
  }

  function remove() {
    certificateStore.remove(id);
    toast.add({ title: `${requirement.name} removed for ${person.name}`, type: "success" });
    onClose();
  }

  return (
    <FormDialog
      open
      onOpenChange={(open) => !open && onClose()}
      title={requirement.name}
      description={`${person.name} · ${person.code}`}
      submitLabel="Save"
      onSubmit={save}
      extraAction={
        certificate && (
          <Button type="button" variant="soft-destructive" onClick={remove}>
            Remove record
          </Button>
        )
      }
    >
      <FieldSet>
        <FieldLegend variant="label">Valid until</FieldLegend>
        <RadioGroup
          aria-label="Valid until"
          value={kind}
          onValueChange={(value) => setKind(value as Certificate["kind"])}
        >
          {KINDS.map((entry) => (
            <Field key={entry.value} orientation="horizontal">
              <RadioGroupItem id={`kind-${entry.value}`} value={entry.value} />
              <FieldLabel htmlFor={`kind-${entry.value}`} className="font-normal">
                {entry.label}
              </FieldLabel>
            </Field>
          ))}
        </RadioGroup>
      </FieldSet>
      {kind === "expires" && (
        <Field data-invalid={missing || undefined}>
          <FieldLabel htmlFor="certificate-end">End date</FieldLabel>
          <Input
            id="certificate-end"
            type="date"
            value={expires}
            aria-invalid={missing || undefined}
            onChange={(event) => {
              setExpires(event.target.value);
              setMissing(false);
            }}
          />
          {missing && <FieldError>Choose the end date.</FieldError>}
        </Field>
      )}
    </FormDialog>
  );
}
