"use client";

import { FileTextIcon, ImageIcon, Trash2Icon, UploadCloudIcon } from "lucide-react";
import { type DragEvent, useId, useState } from "react";
import {
  Attachment,
  AttachmentAction,
  AttachmentActions,
  AttachmentContent,
  AttachmentDescription,
  AttachmentMedia,
  AttachmentTitle,
} from "@/components/ui/attachment";
import { formatFileSize } from "@/lib/format";
import { cn } from "@/lib/utils";

export interface UploadedFile {
  id: string;
  name: string;
  size: number;
  type: string;
  /** The picked file itself, for a preview. */
  file: File;
}

interface FileUploadProps {
  files: UploadedFile[];
  onChange: (files: UploadedFile[]) => void;
  label?: string;
  hint?: string;
  accept?: string;
}

// The picked files stay in the browser: nothing is sent anywhere.
export function FileUpload({
  files,
  onChange,
  label = "Choose files or drop them here",
  hint,
  accept,
}: FileUploadProps) {
  const inputId = useId();
  const [dragging, setDragging] = useState(false);

  function add(list: FileList | null) {
    if (!list?.length) return;
    const added = Array.from(list, (file) => ({
      id: crypto.randomUUID(),
      name: file.name,
      size: file.size,
      type: file.type,
      file,
    }));
    onChange([...files, ...added]);
  }

  function onDrop(event: DragEvent) {
    event.preventDefault();
    setDragging(false);
    add(event.dataTransfer.files);
  }

  return (
    <div className="flex flex-col gap-3">
      <label
        htmlFor={inputId}
        onDragOver={(event) => {
          event.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={onDrop}
        className={cn(
          "flex cursor-pointer flex-col items-center gap-2 rounded-xl border border-dashed border-input p-6 text-center text-sm text-muted-foreground transition-colors hover:bg-muted/30 has-focus-visible:outline-2 has-focus-visible:outline-ring",
          dragging && "border-primary-text bg-primary/10",
        )}
      >
        <UploadCloudIcon className="size-8 text-primary-text" aria-hidden="true" />
        <span className="font-semibold text-foreground">{label}</span>
        {hint && <span className="text-xs">{hint}</span>}
        <input
          id={inputId}
          type="file"
          multiple
          accept={accept}
          className="sr-only"
          onChange={(event) => {
            add(event.target.files);
            // Lets the same file be picked again after it is removed.
            event.target.value = "";
          }}
        />
      </label>
      {files.length > 0 && (
        <ul className="flex flex-col gap-2">
          {files.map((file) => (
            <li key={file.id}>
              <Attachment className="w-full">
                <AttachmentMedia>
                  {file.type.startsWith("image/") ? <ImageIcon /> : <FileTextIcon />}
                </AttachmentMedia>
                <AttachmentContent>
                  <AttachmentTitle>{file.name}</AttachmentTitle>
                  <AttachmentDescription>{formatFileSize(file.size)}</AttachmentDescription>
                </AttachmentContent>
                <AttachmentActions>
                  <AttachmentAction
                    aria-label={`Remove ${file.name}`}
                    onClick={() => onChange(files.filter((other) => other.id !== file.id))}
                  >
                    <Trash2Icon />
                  </AttachmentAction>
                </AttachmentActions>
              </Attachment>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
