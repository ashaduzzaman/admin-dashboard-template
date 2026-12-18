// How the notification list is filtered and grouped. No React, so it is tested.

export type NotificationType =
  | "order_placed"
  | "order_shipped"
  | "order_cancelled"
  | "low_stock"
  | "payment_failed"
  | "user_joined"
  | "message"
  | "report_ready";

export type NotificationCategory = "orders" | "inventory" | "team" | "messages";

export interface AppNotification {
  id: string;
  type: NotificationType;
  title: string;
  body: string;
  /** Page it opens. */
  href?: string;
  read: boolean;
  /** Age, so demo data stays fresh. With a real API, derive it from the timestamp. */
  minutesAgo: number;
}

const CATEGORY: Record<NotificationType, NotificationCategory> = {
  order_placed: "orders",
  order_shipped: "orders",
  order_cancelled: "orders",
  payment_failed: "orders",
  low_stock: "inventory",
  report_ready: "team",
  user_joined: "team",
  message: "messages",
};

const CATEGORY_LABELS: Record<NotificationCategory, string> = {
  orders: "Orders",
  inventory: "Inventory",
  team: "Team",
  messages: "Messages",
};

export type NotificationFilter = "all" | "unread" | NotificationCategory;

/** "All" and "Unread" always; an area only when the list has something in it. */
export function filterChips(items: AppNotification[]) {
  const present = new Set(items.map((item) => CATEGORY[item.type]));
  const chips: { value: NotificationFilter; label: string }[] = [
    { value: "all", label: "All" },
    { value: "unread", label: "Unread" },
  ];
  for (const category of Object.keys(CATEGORY_LABELS) as NotificationCategory[]) {
    if (present.has(category)) chips.push({ value: category, label: CATEGORY_LABELS[category] });
  }
  return chips;
}

export function filterNotifications(items: AppNotification[], filter: NotificationFilter) {
  if (filter === "all") return items;
  if (filter === "unread") return items.filter((item) => !item.read);
  return items.filter((item) => CATEGORY[item.type] === filter);
}

const HOUR = 60;
const DAY = 24 * HOUR;

export interface NotificationGroup {
  label: "New" | "Today" | "This week" | "This month" | "Earlier";
  items: AppNotification[];
}

/**
 * Unread ones come first as "New", whatever their age; the rest by how long ago
 * they arrived. Newest first inside each group; empty groups are left out.
 */
export function groupNotifications(items: AppNotification[]) {
  const groups: NotificationGroup[] = (
    ["New", "Today", "This week", "This month", "Earlier"] as const
  ).map((label) => ({ label, items: [] }));
  const [fresh, today, week, month, earlier] = groups as [
    NotificationGroup,
    NotificationGroup,
    NotificationGroup,
    NotificationGroup,
    NotificationGroup,
  ];

  for (const item of [...items].sort((a, b) => a.minutesAgo - b.minutesAgo)) {
    if (!item.read) fresh.items.push(item);
    else if (item.minutesAgo < DAY) today.items.push(item);
    else if (item.minutesAgo < 7 * DAY) week.items.push(item);
    else if (item.minutesAgo < 30 * DAY) month.items.push(item);
    else earlier.items.push(item);
  }
  return groups.filter((group) => group.items.length > 0);
}

export function timeAgo(minutes: number) {
  if (minutes < 1) return "just now";
  if (minutes < HOUR) return `${minutes}m ago`;
  if (minutes < DAY) return `${Math.floor(minutes / HOUR)}h ago`;
  if (minutes < 7 * DAY) return `${Math.floor(minutes / DAY)}d ago`;
  return `${Math.floor(minutes / (7 * DAY))}w ago`;
}
