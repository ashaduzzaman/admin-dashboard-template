"use client";

import { useState } from "react";
import { FileUpload, type UploadedFile } from "@/components/data/file-upload";
import { FormDialog } from "@/components/data/form-dialog";
import { SelectMenu } from "@/components/data/select-menu";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { toast } from "@/components/ui/toast";
import { DEMO_TODAY } from "@/data/demo";
import { DOCUMENT_CATEGORIES, documentStore, type StoredDocument } from "@/data/documents";
import { useSession } from "@/hooks/use-session";

export function UploadDialog({ onClose }: { onClose: () => void }) {
  const { user } = useSession();
  const [category, setCategory] = useState<StoredDocument["category"]>("Reports");
  const [files, setFiles] = useState<UploadedFile[]>([]);
  const [empty, setEmpty] = useState(false);

  function upload() {
    if (files.length === 0) return setEmpty(true);
    for (const { id, name, size, type, file } of files) {
      documentStore.add({
        id,
        name,
        size,
        type,
        category,
        added: DEMO_TODAY,
        by: user?.name ?? "You",
        reviewed: false,
        url: URL.createObjectURL(file),
      });
    }
    toast.add({
      title: files.length === 1 ? `${files[0]!.name} added` : `${files.length} files added`,
      type: "success",
    });
    onClose();
  }

  return (
    <FormDialog
      open
      onOpenChange={(open) => !open && onClose()}
      title="Upload documents"
      description="Files stay in this browser tab and are gone after a reload."
      submitLabel="Add files"
      onSubmit={upload}
    >
      <Field>
        <FieldLabel htmlFor="upload-category">Category</FieldLabel>
        <SelectMenu
          id="upload-category"
          value={category}
          onChange={(value) => setCategory(value as StoredDocument["category"])}
          options={DOCUMENT_CATEGORIES.map((value) => ({ value, label: value }))}
          className="w-full"
        />
      </Field>
      <Field data-invalid={empty || undefined}>
        <FileUpload
          files={files}
          onChange={(next) => {
            setFiles(next);
            setEmpty(false);
          }}
        />
        {empty && <FieldError>Choose at least one file.</FieldError>}
      </Field>
    </FormDialog>
  );
}
