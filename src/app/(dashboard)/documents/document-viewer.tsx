"use client";

import { CheckIcon, DownloadIcon, Trash2Icon } from "lucide-react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { toast } from "@/components/ui/toast";
import { documentStore, type StoredDocument } from "@/data/documents";
import { formatDate, formatFileSize } from "@/lib/format";
import { DocumentIcon } from "./file-icon";

interface DocumentViewerProps {
  /** The panel is open while there is a document. */
  document: StoredDocument | null;
  onClose: () => void;
  onDelete: (document: StoredDocument) => void;
}

export function DocumentViewer({ document, onClose, onDelete }: DocumentViewerProps) {
  return (
    <Sheet open={document !== null} onOpenChange={(open) => !open && onClose()}>
      <SheetContent className="w-full gap-0 sm:max-w-xl">
        {document && (
          <>
            <SheetHeader className="border-b">
              <SheetTitle className="pr-8 break-all">{document.name}</SheetTitle>
              <SheetDescription>
                {document.category} · {formatFileSize(document.size)} · added{" "}
                {formatDate(document.added)} by {document.by}
              </SheetDescription>
            </SheetHeader>

            <div className="min-h-0 flex-1 overflow-y-auto bg-muted/40 p-4">
              <Preview document={document} />
            </div>

            <SheetFooter className="flex-row flex-wrap border-t pb-[max(1rem,env(safe-area-inset-bottom,0px))]">
              {!document.reviewed && (
                <Button
                  onClick={() => {
                    documentStore.update(document.id, { reviewed: true });
                    toast.add({ title: `${document.name} reviewed`, type: "success" });
                  }}
                >
                  <CheckIcon data-icon="inline-start" />
                  Mark reviewed
                </Button>
              )}
              {document.url && (
                <Button
                  variant="outline"
                  nativeButton={false}
                  render={<a href={document.url} download={document.name} />}
                >
                  <DownloadIcon data-icon="inline-start" />
                  Download
                </Button>
              )}
              <Button
                variant="soft-destructive"
                className="ml-auto"
                onClick={() => onDelete(document)}
              >
                <Trash2Icon data-icon="inline-start" />
                Delete
              </Button>
            </SheetFooter>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}

function Preview({ document }: { document: StoredDocument }) {
  const { url, type, name } = document;

  if (url && type.startsWith("image/")) {
    return (
      <Image
        src={url}
        alt={name}
        width={960}
        height={720}
        unoptimized
        className="h-auto w-full rounded-lg"
      />
    );
  }
  if (url && (type === "application/pdf" || type.startsWith("text/"))) {
    return <iframe src={url} title={name} className="size-full min-h-96 rounded-lg bg-white" />;
  }
  if (url) {
    return (
      <p className="flex flex-col items-center gap-3 py-12 text-center text-sm text-muted-foreground">
        <DocumentIcon type={type} className="size-10" />
        This type of file cannot be shown here. Download it to open it.
      </p>
    );
  }

  // The demo files have no contents: draw a page instead. Paper stays white in every theme.
  return (
    <div
      role="img"
      aria-label={`Sample page of ${name}`}
      className="mx-auto flex aspect-[3/4] w-full max-w-md flex-col gap-3 rounded-md border border-neutral-300 bg-white p-8"
    >
      <span className="h-4 w-2/3 rounded bg-neutral-800" />
      <span className="mb-2 h-2 w-1/3 rounded bg-neutral-400" />
      {[100, 94, 97, 62, 100, 90, 96, 88, 45, 98, 93, 70].map((width, index) => (
        <span key={index} className="h-2 rounded bg-neutral-200" style={{ width: `${width}%` }} />
      ))}
    </div>
  );
}
