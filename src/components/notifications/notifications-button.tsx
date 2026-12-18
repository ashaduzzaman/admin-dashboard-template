"use client";

import { BellIcon } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { useNotifications } from "@/context/notifications";
import type { AppNotification } from "@/lib/notifications";
import { NotificationsBulkAction } from "./bulk-action";
import { NotificationList } from "./notification-list";

// Phones get the full page; wider screens a side panel over the current page.
const PHONE = "(max-width: 767px)";

export function NotificationsButton() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const { items, unreadCount, markRead, dismiss } = useNotifications();

  function openItem(item: AppNotification) {
    markRead(item.id);
    setOpen(false);
    if (item.href) router.push(item.href);
  }

  return (
    <>
      <Button
        variant="topbar"
        size="icon-lg"
        className="relative"
        title="Notifications"
        aria-label={unreadCount > 0 ? `Notifications, ${unreadCount} unread` : "Notifications"}
        aria-haspopup="dialog"
        onClick={() => {
          if (window.matchMedia(PHONE).matches) router.push("/notifications");
          else setOpen(true);
        }}
      >
        <BellIcon />
        {unreadCount > 0 && (
          <span
            aria-hidden="true"
            className="absolute top-1 right-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-danger px-1 text-xs leading-none font-semibold text-danger-foreground"
          >
            {unreadCount > 9 ? "9+" : unreadCount}
          </span>
        )}
      </Button>

      <Sheet open={open} onOpenChange={setOpen}>
        {/* The page behind stays undimmed. */}
        <SheetContent
          overlayClassName="bg-transparent supports-backdrop-filter:backdrop-blur-none"
          className="gap-0 rounded-l-2xl"
        >
          <SheetHeader className="pt-[max(1rem,env(safe-area-inset-top,0px))] pb-1">
            <SheetTitle className="text-2xl font-extrabold">Notifications</SheetTitle>
          </SheetHeader>
          <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
            <NotificationList
              items={items}
              onOpen={openItem}
              onDismiss={dismiss}
              headingLevel="h3"
            />
          </div>
          {items.length > 0 && (
            <div className="border-t p-2">
              <NotificationsBulkAction className="w-full" />
            </div>
          )}
        </SheetContent>
      </Sheet>
    </>
  );
}
