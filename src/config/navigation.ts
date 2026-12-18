// The sidebar is built from this file. Add a page here and it appears in the menu.
import {
  BellIcon,
  BlocksIcon,
  ChartColumnIcon,
  ClipboardCheckIcon,
  ClipboardListIcon,
  FilePlus2Icon,
  FolderOpenIcon,
  Grid3x3Icon,
  InboxIcon,
  LayoutDashboardIcon,
  type LucideIcon,
  PackageIcon,
  SettingsIcon,
  ShieldCheckIcon,
  ShoppingCartIcon,
  SquarePenIcon,
  UsersIcon,
} from "lucide-react";

export interface NavItem {
  label: string;
  href: string;
  icon: LucideIcon;
  /** Shows a count badge. */
  badge?: number;
}

export interface NavSection {
  key: string;
  title: string;
  items: NavItem[];
}

/** Single pages at the top of the sidebar. */
export const mainNav: NavItem[] = [
  { label: "Dashboard", href: "/", icon: LayoutDashboardIcon },
  { label: "Analytics", href: "/analytics", icon: ChartColumnIcon },
  { label: "Inbox", href: "/inbox", icon: InboxIcon, badge: 3 },
];

/** Collapsible groups. Only one is open at a time: the one holding the current page. */
export const navSections: NavSection[] = [
  {
    key: "catalogue",
    title: "Catalogue",
    items: [
      { label: "Products", href: "/products", icon: PackageIcon },
      { label: "Orders", href: "/orders", icon: ShoppingCartIcon },
      { label: "New order", href: "/orders/new", icon: FilePlus2Icon },
    ],
  },
  {
    key: "workspace",
    title: "Workspace",
    items: [
      { label: "Matrix", href: "/matrix", icon: Grid3x3Icon },
      { label: "Documents", href: "/documents", icon: FolderOpenIcon },
      { label: "Checklist", href: "/checklist", icon: ClipboardCheckIcon },
      { label: "Form builder", href: "/builder", icon: SquarePenIcon },
    ],
  },
  {
    key: "admin",
    title: "Admin",
    items: [
      { label: "Users", href: "/users", icon: UsersIcon },
      { label: "Roles", href: "/roles", icon: ShieldCheckIcon },
      { label: "Settings", href: "/settings", icon: SettingsIcon },
    ],
  },
  {
    key: "kit",
    title: "UI kit",
    items: [
      { label: "Components", href: "/components", icon: BlocksIcon },
      { label: "Notifications", href: "/notifications", icon: BellIcon },
    ],
  },
];

/** The "Add" menu on phones and the floating button on the dashboard. */
export const quickActions = [
  { label: "New order", href: "/orders/new", icon: FilePlus2Icon, primary: true },
  { label: "Upload a document", href: "/documents", icon: FolderOpenIcon },
  { label: "Start a checklist", href: "/checklist", icon: ClipboardListIcon },
  { label: "Open the inbox", href: "/inbox", icon: InboxIcon },
];

/** True for the page itself and everything under it. */
export function isActivePath(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

/**
 * The single item to highlight: the longest match wins, so /orders/new lights up
 * "New order" and not also "Orders".
 */
export function activeHref(pathname: string) {
  const matches = [...mainNav, ...navSections.flatMap((section) => section.items)]
    .filter((item) => isActivePath(pathname, item.href))
    .sort((a, b) => b.href.length - a.href.length);
  return matches[0]?.href ?? null;
}

export function activeSectionKey(pathname: string) {
  const href = activeHref(pathname);
  return (
    navSections.find((section) => section.items.some((item) => item.href === href))?.key ?? null
  );
}
