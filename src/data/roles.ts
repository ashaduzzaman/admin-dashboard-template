import { createStore } from "@/lib/store";

export const RESOURCES = [
  "Users",
  "Products",
  "Orders",
  "Documents",
  "Checklists",
  "Reports",
] as const;

export const ACTIONS = ["view", "create", "edit", "delete"] as const;

/** "orders:edit" and so on. */
export const permission = (resource: string, action: string) =>
  `${resource.toLowerCase()}:${action}`;

const all = RESOURCES.flatMap((resource) => ACTIONS.map((action) => permission(resource, action)));
const only = (...actions: string[]) =>
  all.filter((entry) => actions.includes(entry.split(":")[1]!));

export interface Role {
  id: string;
  name: string;
  description: string;
  permissions: string[];
  /** Built-in roles cannot be changed or removed. */
  locked?: boolean;
}

export const roleStore = createStore<Role>([
  {
    id: "r-1",
    name: "Administrator",
    description: "Everything, including users and settings.",
    permissions: all,
    locked: true,
  },
  {
    id: "r-2",
    name: "Manager",
    description: "Runs day-to-day work but cannot delete.",
    permissions: only("view", "create", "edit"),
  },
  {
    id: "r-3",
    name: "Editor",
    description: "Keeps products and documents up to date.",
    permissions: only("view", "edit"),
  },
  {
    id: "r-4",
    name: "Viewer",
    description: "Looks, but changes nothing.",
    permissions: only("view"),
  },
]);
