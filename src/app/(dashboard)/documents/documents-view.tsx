"use client";

import { FolderOpenIcon, LayoutGridIcon, ListIcon, UploadIcon } from "lucide-react";
import { useState } from "react";
import { ConfirmDialog } from "@/components/data/confirm-dialog";
import { PageHeader } from "@/components/data/page-header";
import { SearchField } from "@/components/data/search-field";
import { SelectMenu } from "@/components/data/select-menu";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Empty, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty";
import { toast } from "@/components/ui/toast";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { DOCUMENT_CATEGORIES, documentStore, type StoredDocument } from "@/data/documents";
import { useStore } from "@/hooks/use-store";
import { formatDate, formatFileSize } from "@/lib/format";
import { cn } from "@/lib/utils";
import { DocumentViewer } from "./document-viewer";
import { DocumentIcon } from "./file-icon";
import { UploadDialog } from "./upload-dialog";

const SORTS = [
  { value: "newest", label: "Newest first" },
  { value: "oldest", label: "Oldest first" },
  { value: "name", label: "Name, A to Z" },
];

const COMPARE: Record<string, (a: StoredDocument, b: StoredDocument) => number> = {
  newest: (a, b) => b.added.localeCompare(a.added),
  oldest: (a, b) => a.added.localeCompare(b.added),
  name: (a, b) => a.name.localeCompare(b.name),
};

export function DocumentsView() {
  const documents = useStore(documentStore);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState("newest");
  const [view, setView] = useState("grid");
  const [openId, setOpenId] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
  const [deleting, setDeleting] = useState<StoredDocument | null>(null);

  const query = search.trim().toLowerCase();
  const shown = documents
    .filter(
      (document) =>
        (category === "all" || document.category === category) &&
        document.name.toLowerCase().includes(query),
    )
    .sort(COMPARE[sort]);
  const grid = view === "grid";

  function remove(document: StoredDocument) {
    if (document.url) URL.revokeObjectURL(document.url);
    documentStore.remove(document.id);
    toast.add({ title: `${document.name} deleted`, type: "success" });
    setDeleting(null);
    setOpenId(null);
  }

  return (
    <>
      <PageHeader
        title="Documents"
        description="Contracts, policies, manuals and reports"
        actions={
          <Button onClick={() => setUploading(true)}>
            <UploadIcon data-icon="inline-start" />
            Upload
          </Button>
        }
      />

      <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
        <SearchField value={search} onChange={setSearch} placeholder="Search by file name" />
        <SelectMenu
          label="Category"
          value={category}
          onChange={setCategory}
          options={[
            { value: "all", label: "All categories" },
            ...DOCUMENT_CATEGORIES.map((value) => ({ value, label: value })),
          ]}
          className="w-full lg:w-48"
        />
        <div className="flex items-center gap-3 lg:ml-auto">
          <SelectMenu
            label="Sort by"
            value={sort}
            onChange={setSort}
            options={SORTS}
            className="w-44"
          />
          <ToggleGroup
            aria-label="Layout"
            variant="outline"
            value={[view]}
            onValueChange={(value) => value[0] && setView(value[0])}
          >
            <ToggleGroupItem value="grid" aria-label="Grid">
              <LayoutGridIcon />
            </ToggleGroupItem>
            <ToggleGroupItem value="list" aria-label="List">
              <ListIcon />
            </ToggleGroupItem>
          </ToggleGroup>
        </div>
      </div>

      {shown.length === 0 ? (
        <Empty className="border">
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <FolderOpenIcon />
            </EmptyMedia>
            <EmptyTitle>No documents here</EmptyTitle>
          </EmptyHeader>
        </Empty>
      ) : (
        <ul
          className={cn(
            grid
              ? "grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5"
              : "flex flex-col divide-y overflow-hidden rounded-xl border bg-card",
          )}
        >
          {shown.map((document) => (
            <li key={document.id} className="min-w-0">
              <button
                type="button"
                onClick={() => setOpenId(document.id)}
                className={cn(
                  "w-full text-left transition-colors hover:bg-muted/40",
                  grid
                    ? "flex h-full flex-col overflow-hidden rounded-xl border bg-card"
                    : "flex items-center gap-3 p-3 focus-visible:-outline-offset-2",
                )}
              >
                {grid ? (
                  <span className="flex aspect-[4/3] items-center justify-center border-b bg-muted/50">
                    <DocumentIcon type={document.type} className="size-10" />
                  </span>
                ) : (
                  <DocumentIcon type={document.type} className="size-6 shrink-0" />
                )}
                <span className={cn("flex min-w-0 flex-1 flex-col", grid && "gap-1 p-3")}>
                  <span className="truncate text-sm font-semibold" title={document.name}>
                    {document.name}
                  </span>
                  <span className="truncate text-xs text-muted-foreground">
                    {document.category} · {formatFileSize(document.size)}
                    {!grid && ` · ${formatDate(document.added)}`}
                  </span>
                  {grid && !document.reviewed && <Badge variant="warning">To review</Badge>}
                </span>
                {!grid && !document.reviewed && <Badge variant="warning">To review</Badge>}
              </button>
            </li>
          ))}
        </ul>
      )}

      <DocumentViewer
        document={documents.find((entry) => entry.id === openId) ?? null}
        onClose={() => setOpenId(null)}
        onDelete={setDeleting}
      />
      {uploading && <UploadDialog onClose={() => setUploading(false)} />}
      <ConfirmDialog
        open={deleting !== null}
        onOpenChange={(open) => !open && setDeleting(null)}
        title={`Delete ${deleting?.name}?`}
        description="This cannot be undone."
        confirmLabel="Delete file"
        tone="destructive"
        onConfirm={() => deleting && remove(deleting)}
      />
    </>
  );
}
