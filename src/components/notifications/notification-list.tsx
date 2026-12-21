"use client";

import {
  BellOffIcon,
  ChartColumnIcon,
  CircleXIcon,
  CreditCardIcon,
  type LucideIcon,
  MessageSquareIcon,
  PackageMinusIcon,
  ShoppingCartIcon,
  TruckIcon,
  UserPlusIcon,
  XIcon,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useRef, useState } from "react";
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import {
  type AppNotification,
  filterChips,
  filterNotifications,
  groupNotifications,
  type NotificationFilter,
  type NotificationType,
  timeAgo,
} from "@/lib/notifications";
import { cn } from "@/lib/utils";

// Red is kept for real trouble: most notifications are information or a step done.
const TONES = {
  error: "bg-destructive/10 text-destructive",
  warning: "bg-warning/10 text-warning",
  success: "bg-success/10 text-success",
  primary: "bg-primary/10 text-primary-text",
  muted: "bg-muted text-muted-foreground",
};

const KINDS: Record<NotificationType, { icon: LucideIcon; tone: keyof typeof TONES }> = {
  order_placed: { icon: ShoppingCartIcon, tone: "primary" },
  order_shipped: { icon: TruckIcon, tone: "success" },
  order_cancelled: { icon: CircleXIcon, tone: "muted" },
  low_stock: { icon: PackageMinusIcon, tone: "warning" },
  payment_failed: { icon: CreditCardIcon, tone: "error" },
  user_joined: { icon: UserPlusIcon, tone: "success" },
  message: { icon: MessageSquareIcon, tone: "primary" },
  report_ready: { icon: ChartColumnIcon, tone: "primary" },
};

interface NotificationListProps {
  items: AppNotification[];
  onOpen: (item: AppNotification) => void;
  onDismiss: (id: string) => void;
  /** One level below the title around the list. */
  headingLevel: "h2" | "h3";
}

export function NotificationList({
  items,
  onOpen,
  onDismiss,
  headingLevel: Heading,
}: NotificationListProps) {
  const [filter, setFilter] = useState<NotificationFilter>("all");
  const listRef = useRef<HTMLDivElement>(null);

  const chips = filterChips(items);
  // An area chip goes away with its last notification; fall back to All.
  const active = chips.some((chip) => chip.value === filter) ? filter : "all";
  const groups = groupNotifications(filterNotifications(items, active));

  return (
    <div ref={listRef} tabIndex={-1} className="focus-visible:outline-hidden">
      {items.length > 0 && (
        <ToggleGroup
          aria-label="Filter notifications"
          variant="outline"
          size="sm"
          value={[active]}
          onValueChange={(next: string[]) => setFilter((next[0] as NotificationFilter) ?? "all")}
          className="w-full flex-wrap px-4 py-3"
        >
          {chips.map((chip) => (
            <ToggleGroupItem key={chip.value} value={chip.value} className="rounded-full px-4">
              {chip.label}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
      )}

      {groups.length === 0 ? (
        <Empty className="py-16">
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <BellOffIcon />
            </EmptyMedia>
            <EmptyTitle>
              {items.length === 0 ? "No notifications" : "No unread notifications"}
            </EmptyTitle>
            {items.length === 0 && (
              <EmptyDescription>New alerts will show up here.</EmptyDescription>
            )}
          </EmptyHeader>
        </Empty>
      ) : (
        groups.map((group, index) => (
          <section key={group.label} aria-label={group.label} className="pb-2">
            {index > 0 && <div className="mx-4 border-t" />}
            <Heading className="px-4 pt-3 pb-1 text-base font-bold">{group.label}</Heading>
            <ul>
              <AnimatePresence initial={false}>
                {group.items.map((item) => {
                  const { icon: Icon, tone } = KINDS[item.type];
                  return (
                    <motion.li
                      key={item.id}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.2, ease: "easeOut" }}
                      className={cn(
                        "relative flex items-center overflow-hidden transition-colors hover:bg-muted/60",
                        !item.read && "bg-primary/10",
                      )}
                    >
                      <button
                        type="button"
                        onClick={() => onOpen(item)}
                        className="flex min-w-0 flex-1 items-start gap-3 px-4 py-3 text-left -outline-offset-2"
                      >
                        <span
                          className={cn(
                            "flex size-11 shrink-0 items-center justify-center rounded-full",
                            TONES[tone],
                          )}
                        >
                          <Icon className="size-5" aria-hidden="true" />
                        </span>
                        <span className="min-w-0 flex-1 self-center text-sm leading-snug break-words">
                          {!item.read && <span className="sr-only">Unread: </span>}
                          <span className="block font-bold">{item.title}</span>
                          <span className="line-clamp-3">{item.body}</span>
                          <span className="mt-1 block text-xs text-muted-foreground">
                            {timeAgo(item.minutesAgo)}
                          </span>
                        </span>
                        {!item.read && (
                          <span
                            className="size-2 shrink-0 self-center rounded-full bg-primary-text"
                            aria-hidden="true"
                          />
                        )}
                      </button>
                      <button
                        type="button"
                        title="Dismiss"
                        aria-label={`Dismiss notification: ${item.title}`}
                        onClick={() => {
                          // The focused button is about to go; keep focus in the list.
                          listRef.current?.focus({ preventScroll: true });
                          onDismiss(item.id);
                        }}
                        className="mr-2 flex size-9 shrink-0 items-center justify-center rounded-full text-muted-foreground hover:bg-muted hover:text-destructive"
                      >
                        <XIcon className="size-4.5" aria-hidden="true" />
                      </button>
                    </motion.li>
                  );
                })}
              </AnimatePresence>
            </ul>
          </section>
        ))
      )}
    </div>
  );
}
