"use client";

import { CircleHelpIcon, Trash2Icon, TriangleAlertIcon, CircleCheckIcon } from "lucide-react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogMedia,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Spinner } from "@/components/ui/spinner";

const TONES = {
  default: { icon: CircleHelpIcon, media: "", button: "default" },
  success: { icon: CircleCheckIcon, media: "bg-success/10 text-success", button: "success" },
  warning: { icon: TriangleAlertIcon, media: "bg-warning/10 text-warning", button: "warning" },
  destructive: {
    icon: Trash2Icon,
    media: "bg-destructive/10 text-destructive",
    button: "destructive",
  },
} as const;

interface ConfirmDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description: string;
  confirmLabel: string;
  cancelLabel?: string;
  /** "destructive" for anything that cannot be undone. */
  tone?: keyof typeof TONES;
  loading?: boolean;
  onConfirm: () => void;
}

export function ConfirmDialog({
  open,
  onOpenChange,
  title,
  description,
  confirmLabel,
  cancelLabel = "Cancel",
  tone = "default",
  loading = false,
  onConfirm,
}: ConfirmDialogProps) {
  const { icon: Icon, media, button } = TONES[tone];

  return (
    // While the action runs the dialog stays open.
    <AlertDialog open={open} onOpenChange={(next) => !loading && onOpenChange(next)}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogMedia className={media}>
            <Icon aria-hidden="true" />
          </AlertDialogMedia>
          <AlertDialogTitle>{title}</AlertDialogTitle>
          <AlertDialogDescription>{description}</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel disabled={loading}>{cancelLabel}</AlertDialogCancel>
          <AlertDialogAction variant={button} disabled={loading} onClick={onConfirm}>
            {loading && <Spinner data-icon="inline-start" />}
            {confirmLabel}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
