import { createStore } from "@/lib/store";
import { daysAgo } from "./demo";

export type UserStatus = "Active" | "Invited" | "Suspended";

export interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  status: UserStatus;
  /** Empty until the person first signs in. */
  lastActive: string;
}

const person = (
  index: number,
  name: string,
  role: string,
  status: UserStatus,
  seenDaysAgo: number | null,
): User => ({
  id: `u-${index}`,
  name,
  email: `${name.toLowerCase().replace(/ /g, ".")}@example.com`,
  role,
  status,
  lastActive: seenDaysAgo === null ? "" : daysAgo(seenDaysAgo),
});

export const userStore = createStore<User>([
  person(1, "Alex Morgan", "Administrator", "Active", 0),
  person(2, "Sam Lee", "Manager", "Active", 0),
  person(3, "Priya Nair", "Editor", "Active", 1),
  person(4, "Jordan Kim", "Viewer", "Active", 2),
  person(5, "Maria Silva", "Manager", "Active", 3),
  person(6, "Tom Becker", "Editor", "Suspended", 40),
  person(7, "Aisha Bello", "Viewer", "Invited", null),
  person(8, "Chen Wei", "Editor", "Active", 5),
  person(9, "Lucia Rossi", "Viewer", "Active", 6),
  person(10, "Noah Fischer", "Manager", "Active", 8),
  person(11, "Omar Haddad", "Editor", "Invited", null),
  person(12, "Emma Novak", "Viewer", "Active", 12),
  person(13, "Kenji Sato", "Editor", "Active", 15),
  person(14, "Ines Duarte", "Viewer", "Suspended", 90),
]);
