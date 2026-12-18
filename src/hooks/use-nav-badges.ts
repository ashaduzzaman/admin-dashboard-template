"use client";

import { ticketStore } from "@/data/tickets";
import { ticketState } from "@/lib/tickets";
import { useStore } from "./use-store";

/** The count shown beside a menu item, by its address. */
export function useNavBadges(): Record<string, number> {
  const tickets = useStore(ticketStore);
  return { "/inbox": tickets.filter((ticket) => ticketState(ticket) === "waiting").length };
}
