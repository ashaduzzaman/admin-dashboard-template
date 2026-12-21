// Builds the dashboard from the demo records. Replace with your own queries.
import {
  ClipboardCheckIcon,
  FileTextIcon,
  FolderOpenIcon,
  InboxIcon,
  MailIcon,
  PackageIcon,
  PackageXIcon,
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
import { certificateStatus } from "@/lib/certificates";
import type { ChecklistTemplate } from "@/lib/checklist";
import { isOverdue, LOW_STOCK } from "@/lib/commerce";
import type { Certificate } from "@/lib/certificates";
import { byActivity, type Ticket, ticketState } from "@/lib/tickets";
import { headlineStats } from "./analytics";
import type { Submission } from "./checklists";
import { DEMO_TODAY, lastDays } from "./demo";
import type { StoredDocument } from "./documents";
import type { Order } from "./orders";
import type { Product } from "./products";
import type { Role } from "./roles";
import type { User } from "./users";

export interface DashboardRecords {
  orders: Order[];
  products: Product[];
  users: User[];
  roles: Role[];
  tickets: Ticket[];
  certificates: Certificate[];
  documents: StoredDocument[];
  submissions: Submission[];
  templates: ChecklistTemplate[];
}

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

/** "1 ticket is" or "3 tickets are", followed by the rest of the sentence. */
const sentence = (count: number, noun: string, rest: string) =>
  `${count} ${noun}${count === 1 ? " is" : "s are"} ${rest}`;

export function countOpenWork(records: DashboardRecords) {
  return {
    overduePayments: records.orders.filter((order) => isOverdue(order, DEMO_TODAY)).length,
    waitingTickets: records.tickets.filter((ticket) => ticketState(ticket) === "waiting").length,
    openProblems: records.submissions
      .flatMap((submission) => submission.problems)
      .filter((problem) => !problem.resolved).length,
    dueSoon: records.certificates.filter(
      (certificate) => certificateStatus(certificate, DEMO_TODAY) === "due-soon",
    ).length,
    toReview: records.documents.filter((document) => !document.reviewed).length,
    outOfStock: records.products.filter((product) => product.stock === 0).length,
  };
}

export function buildDashboard(records: DashboardRecords) {
  const { orders, products, users, roles, tickets, documents, submissions, templates } = records;
  const open = countOpenWork(records);
  const countUsers = (status: User["status"]) =>
    users.filter((user) => user.status === status).length;

  const attentionItems: AttentionItem[] = [
    {
      id: "payments",
      label: "orders with an overdue payment",
      area: "Payments",
      value: open.overduePayments,
      severity: "error",
      href: "/orders",
      action: "Review",
    },
    {
      id: "replies",
      label: "tickets waiting for a reply",
      area: "Inbox",
      value: open.waitingTickets,
      severity: "error",
      href: "/inbox",
      action: "Reply",
    },
    {
      id: "checklists",
      label: "checklist problems to follow up",
      area: "Checklists",
      value: open.openProblems,
      severity: "warning",
      href: "/checklist",
      action: "Open",
    },
    {
      id: "renewals",
      label: "certificates expiring within 30 days",
      area: "Certificates",
      value: open.dueSoon,
      severity: "warning",
      href: "/matrix",
      action: "Renew",
    },
    {
      id: "documents",
      label: "documents waiting for review",
      area: "Documents",
      value: open.toReview,
      severity: "warning",
      href: "/documents",
      action: "Review",
    },
    {
      id: "stock",
      label: "products out of stock",
      area: "Stock",
      value: open.outOfStock,
      severity: "error",
      href: "/products",
      action: "Restock",
    },
  ];

  const moduleCards = [
    {
      title: "Orders",
      icon: ShoppingCartIcon,
      value: headlineStats.orders,
      valueLabel: "orders this month",
      status: open.overduePayments
        ? {
            severity: "warning" as const,
            text: sentence(open.overduePayments, "payment", "overdue"),
          }
        : { severity: "ok" as const, text: "No payments are overdue" },
      trend: lastDays([1, 0, 2, 1, 3, 2, 1, 0, 2, 4, 3, 2, 3, 4]),
      trendLabel: "late per day",
      recent: orders.slice(0, 3).map((order) => ({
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
      status: open.waitingTickets
        ? {
            severity: "error" as const,
            text: sentence(open.waitingTickets, "ticket", "waiting for a reply"),
          }
        : { severity: "ok" as const, text: "Every ticket has an answer" },
      trend: lastDays([0, 1, 1, 0, 2, 1, 0, 0, 1, 2, 1, 3, 2, 3]),
      trendLabel: "late per day",
      recent: [...tickets]
        .sort(byActivity)
        .slice(0, 3)
        .map((ticket) => ({
          id: ticket.id,
          title: ticket.subject,
          detail: ticket.assignee || "Unassigned",
          date: ticket.messages.at(-1)?.date ?? DEMO_TODAY,
          ok: ticketState(ticket) !== "waiting",
        })),
      okLabel: "Answered",
      problemLabel: "Waiting",
      href: "/inbox",
    },
    {
      title: "Checklists",
      icon: ClipboardCheckIcon,
      // The demo keeps only the latest few; the rest of the month is a fixed number.
      value: 57 + submissions.length,
      valueLabel: "submitted this month",
      status: open.openProblems
        ? {
            severity: "error" as const,
            text: sentence(open.openProblems, "problem", "still open"),
          }
        : { severity: "ok" as const, text: "No problems are open" },
      trend: lastDays([0, 0, 1, 0, 0, 0, 2, 0, 1, 0, 0, 1, 0, 1]),
      trendLabel: "problems per day",
      recent: submissions.slice(0, 3).map((submission) => ({
        id: submission.id,
        title: submission.template,
        detail: submission.by,
        date: submission.date,
        ok: submission.problems.every((problem) => problem.resolved),
      })),
      okLabel: "Passed",
      problemLabel: "Problem",
      href: "/checklist",
    },
    {
      title: "Documents",
      icon: FolderOpenIcon,
      value: documents.length,
      valueLabel: "files stored",
      status: open.toReview
        ? {
            severity: "warning" as const,
            text: sentence(open.toReview, "file", "waiting for review"),
          }
        : { severity: "ok" as const, text: "Everything has been reviewed" },
      trend: lastDays([0, 0, 0, 0, 0, 0, 0]),
      trendLabel: "rejections",
      recent: [...documents]
        .sort((a, b) => b.added.localeCompare(a.added))
        .slice(0, 3)
        .map((document) => ({
          id: document.id,
          title: document.name,
          detail: document.category,
          date: document.added,
          ok: document.reviewed,
        })),
      okLabel: "Reviewed",
      problemLabel: "To review",
      href: "/documents",
    },
  ];

  const statGroups: { title: string; icon: typeof PackageIcon; groups: StatGroup[] }[] = [
    {
      title: "Catalogue",
      icon: PackageIcon,
      groups: [
        {
          rows: [
            { label: "Products", value: products.length, icon: PackageIcon },
            {
              label: "Low on stock",
              value: products.filter((product) => product.stock < LOW_STOCK).length,
              icon: TriangleAlertIcon,
            },
            { label: "Out of stock", value: open.outOfStock, icon: PackageXIcon },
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
        { label: "Access", rows: [{ label: "Roles", value: roles.length, icon: ShieldCheckIcon }] },
      ],
    },
    {
      title: "Content",
      icon: FileTextIcon,
      groups: [
        {
          rows: [
            { label: "Documents", value: documents.length, icon: FileTextIcon },
            { label: "Form templates", value: templates.length, icon: PencilLineIcon },
            { label: "To review", value: open.toReview, icon: FolderOpenIcon },
          ],
        },
      ],
    },
  ];

  return { attentionItems, moduleCards, statGroups };
}
