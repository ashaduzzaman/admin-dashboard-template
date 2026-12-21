import { FileIcon, FileSpreadsheetIcon, FileTextIcon, ImageIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export function DocumentIcon({ type, className }: { type: string; className?: string }) {
  const Icon = type.startsWith("image/")
    ? ImageIcon
    : type.includes("spreadsheet") || type.includes("csv")
      ? FileSpreadsheetIcon
      : type === "application/pdf" || type.startsWith("text/")
        ? FileTextIcon
        : FileIcon;
  return <Icon className={cn("text-primary-text", className)} aria-hidden="true" />;
}
