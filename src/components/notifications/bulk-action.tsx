"use client";

import { CheckCheckIcon, Trash2Icon } from "lucide-react";
import { useState } from "react";
import { ConfirmDialog } from "@/components/data/confirm-dialog";
import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/toast";
import { useNotifications } from "@/context/notifications";
import { cn } from "@/lib/utils";

/** "Mark all read" while something is unread, otherwise "Clear all". */
export function NotificationsBulkAction({ className }: { className?: string }) {
  const { items, unreadCount, markAllRead, clearAll } = useNotifications();
  const [confirming, setConfirming] = useState(false);

  if (items.length === 0) return null;
  const unread = unreadCount > 0;

  return (
    <>
      <Button
        variant="ghost"
        className={cn(unread ? "text-primary-text" : "text-destructive", className)}
        onClick={unread ? markAllRead : () => setConfirming(true)}
      >
        {unread ? (
          <CheckCheckIcon data-icon="inline-start" />
        ) : (
          <Trash2Icon data-icon="inline-start" />
        )}
        {unread ? "Mark all read" : "Clear all"}
      </Button>
      <ConfirmDialog
        open={confirming}
        onOpenChange={setConfirming}
        tone="destructive"
        title="Clear all notifications?"
        description="Every notification will be removed. This can't be undone."
        confirmLabel="Clear all"
        onConfirm={() => {
          clearAll();
          setConfirming(false);
          toast.add({ title: "Notifications cleared", type: "success" });
        }}
      />
    </>
  );
}
