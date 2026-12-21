"use client";

import { useRouter } from "next/navigation";
import { PageHeader } from "@/components/data/page-header";
import { NotificationsBulkAction } from "@/components/notifications/bulk-action";
import { NotificationList } from "@/components/notifications/notification-list";
import { Card } from "@/components/ui/card";
import { useNotifications } from "@/context/notifications";

export function NotificationsView() {
  const router = useRouter();
  const { items, markRead, dismiss } = useNotifications();

  return (
    <div className="mx-auto flex w-full max-w-2xl flex-col gap-4">
      <PageHeader title="Notifications" actions={<NotificationsBulkAction />} />
      <Card className="gap-0 py-0">
        <NotificationList
          items={items}
          headingLevel="h2"
          onDismiss={dismiss}
          onOpen={(item) => {
            markRead(item.id);
            if (item.href) router.push(item.href);
          }}
        />
      </Card>
    </div>
  );
}
