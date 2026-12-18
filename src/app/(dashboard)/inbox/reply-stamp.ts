import { DEMO_TODAY } from "@/data/demo";
import { lastMessage, type Ticket } from "@/lib/tickets";

/** Today in demo time, never earlier than the message being answered. */
export function replyStamp(ticket: Ticket) {
  const now = new Date().toTimeString().slice(0, 5);
  const last = lastMessage(ticket);
  return {
    date: DEMO_TODAY,
    time: last && last.date === DEMO_TODAY && last.time > now ? last.time : now,
  };
}
