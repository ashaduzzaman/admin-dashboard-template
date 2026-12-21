// Invented figures for the dashboard. Replace with your own queries.
import {
  ArchiveIcon,
  ClipboardCheckIcon,
  FileTextIcon,
  FolderOpenIcon,
  InboxIcon,
  MailIcon,
  PackageIcon,
  PencilLineIcon,
  SettingsIcon,
  ShieldCheckIcon,
  ShoppingCartIcon,
  TriangleAlertIcon,
  UserCheckIcon,
  UsersIcon,
} from "lucide-react";
import type { AttentionItem } from "@/components/dashboard/attention-panel";
import type { StatGroup } from "@/components/dashboard/grouped-stat-card";
import type { Shortcut } from "@/components/dashboard/shortcuts";
import { isOverdue } from "@/lib/commerce";
import { headlineStats } from "./analytics";
import { daysAgo, DEMO_TODAY, lastDays } from "./demo";
import { orderStore } from "./orders";
import { productStore } from "./products";
import { roleStore } from "./roles";
import { userStore } from "./users";

const countUsers = (status: string) =>
  userStore.initial().filter((user) => user.status === status).length;

export const attentionItems: AttentionItem[] = [
  {
    id: "payments",
    label: "orders with an overdue payment",
    area: "Payments",
    value: headlineStats.overduePayments,
    severity: "error",
    href: "/orders",
    action: "Review",
  },
  {
    id: "replies",
    label: "tickets past their reply time",
    area: "Inbox",
    value: 3,
    severity: "error",
    href: "/inbox",
    action: "Reply",
  },
  {
    id: "checklists",
    label: "checklist problems to follow up",
    area: "Checklists",
    value: 2,
    severity: "warning",
    href: "/checklist",
    action: "Open",
  },
  {
    id: "renewals",
    label: "certificates expiring this month",
    area: "Certificates",
    value: 5,
    severity: "warning",
    href: "/matrix",
    action: "Renew",
  },
  {
    id: "documents",
    label: "documents waiting for review",
    area: "Documents",
    value: 0,
    severity: "warning",
    href: "/documents",
    action: "Review",
  },
  {
    id: "stock",
    label: "products out of stock",
    area: "Stock",
    value: 0,
    severity: "error",
    href: "/products",
    action: "Restock",
  },
];

export const shortcutGroups: { title: string; shortcuts: Shortcut[] }[] = [
  {
    title: "Everyday",
    shortcuts: [
      { label: "New order", href: "/orders/new", icon: ShoppingCartIcon, primary: true },
      { label: "Start a checklist", href: "/checklist", icon: ClipboardCheckIcon },
      { label: "Upload a document", href: "/documents", icon: FolderOpenIcon },
    ],
  },
  {
    title: "Manage",
    shortcuts: [
      { label: "Products", href: "/products", icon: PackageIcon },
      { label: "Users", href: "/users", icon: UsersIcon },
      { label: "Settings", href: "/settings", icon: SettingsIcon },
    ],
  },
];

export const moduleCards = [
  {
    title: "Orders",
    icon: ShoppingCartIcon,
    value: headlineStats.orders,
    valueLabel: "orders this month",
    status: {
      severity: "warning" as const,
      text: `${headlineStats.overduePayments} payments are overdue`,
    },
    trend: lastDays([1, 0, 2, 1, 3, 2, 1, 0, 2, 4, 3, 2, 3, 4]),
    trendLabel: "late per day",
    recent: orderStore
      .initial()
      .slice(0, 3)
      .map((order) => ({
        id: order.id,
        title: order.customer,
        detail: order.id,
        date: order.date,
        ok: !order.cancelled && !isOverdue(order, DEMO_TODAY),
      })),
    okLabel: "On track",
    problemLabel: "Overdue",
    href: "/orders",
  },
  {
    title: "Support",
    icon: InboxIcon,
    value: headlineStats.tickets,
    valueLabel: "tickets this month",
    status: { severity: "error" as const, text: "3 tickets are past their reply time" },
    trend: lastDays([0, 1, 1, 0, 2, 1, 0, 0, 1, 2, 1, 3, 2, 3]),
    trendLabel: "late per day",
    recent: [
      {
        id: "t1",
        title: "Cannot download invoice",
        detail: "Sam Lee",
        date: daysAgo(0),
        ok: false,
      },
      {
        id: "t2",
        title: "Change delivery address",
        detail: "Priya Nair",
        date: daysAgo(1),
        ok: true,
      },
    ],
    okLabel: "Answered",
    problemLabel: "Waiting",
    href: "/inbox",
  },
  {
    title: "Checklists",
    icon: ClipboardCheckIcon,
    value: 61,
    valueLabel: "submitted this month",
    status: { severity: "error" as const, text: "2 problems are still open" },
    trend: lastDays([0, 0, 1, 0, 0, 0, 2, 0, 1, 0, 0, 1, 0, 1]),
    trendLabel: "problems per day",
    recent: [
      { id: "c1", title: "Opening checklist", detail: "Jordan Kim", date: daysAgo(0), ok: true },
      { id: "c2", title: "Safety walk", detail: "Alex Morgan", date: daysAgo(1), ok: false },
    ],
    okLabel: "Passed",
    problemLabel: "Problem",
    href: "/checklist",
  },
  {
    title: "Documents",
    icon: FolderOpenIcon,
    value: 134,
    valueLabel: "files stored",
    status: { severity: "ok" as const, text: "Everything has been reviewed" },
    trend: lastDays([0, 0, 0, 0, 0, 0, 0]),
    trendLabel: "rejections",
    recent: [
      {
        id: "d1",
        title: "Supplier agreement.pdf",
        detail: "Contracts",
        date: daysAgo(3),
        ok: true,
      },
    ],
    okLabel: "Reviewed",
    problemLabel: "Rejected",
    href: "/documents",
  },
];

export const statGroups: { title: string; icon: typeof PackageIcon; groups: StatGroup[] }[] = [
  {
    title: "Catalogue",
    icon: PackageIcon,
    groups: [
      {
        rows: [
          { label: "Products", value: productStore.initial().length, icon: PackageIcon },
          { label: "Low on stock", value: headlineStats.lowStock, icon: TriangleAlertIcon },
          { label: "Archived", value: 0, icon: ArchiveIcon },
        ],
      },
    ],
  },
  {
    title: "Team",
    icon: UsersIcon,
    groups: [
      {
        label: "People",
        rows: [
          { label: "Active members", value: countUsers("Active"), icon: UserCheckIcon },
          { label: "Pending invites", value: countUsers("Invited"), icon: MailIcon },
        ],
      },
      {
        label: "Access",
        rows: [{ label: "Roles", value: roleStore.initial().length, icon: ShieldCheckIcon }],
      },
    ],
  },
  {
    title: "Content",
    icon: FileTextIcon,
    groups: [
      {
        rows: [
          { label: "Documents", value: 134, icon: FileTextIcon },
          { label: "Form templates", value: 9, icon: PencilLineIcon },
          { label: "Drafts", value: 0, icon: ArchiveIcon },
        ],
      },
    ],
  },
];
