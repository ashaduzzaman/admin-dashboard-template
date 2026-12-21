// When a support ticket needs an answer. Pure functions, so they are tested.

export interface TicketMessage {
  id: string;
  /** "them" is whoever raised the ticket, "us" is your team. */
  side: "them" | "us";
  author: string;
  text: string;
  date: string;
  /** 24-hour "hh:mm". */
  time: string;
  photos?: { id: string; url: string; name: string }[];
}

export interface Ticket {
  id: string;
  subject: string;
  requester: string;
  company: string;
  /** Empty while nobody has taken it. */
  assignee: string;
  priority: "Low" | "Normal" | "High";
  closed: boolean;
  messages: TicketMessage[];
}

export type TicketState = "waiting" | "answered" | "closed";

export const TICKET_STATE_LABELS: Record<TicketState, string> = {
  waiting: "Waiting",
  answered: "Answered",
  closed: "Closed",
};

export const lastMessage = (ticket: Ticket) => ticket.messages.at(-1);

/** A ticket is waiting while the last word is theirs. */
export function ticketState(ticket: Ticket): TicketState {
  if (ticket.closed) return "closed";
  return lastMessage(ticket)?.side === "them" ? "waiting" : "answered";
}

/** Newest activity first. */
export function byActivity(a: Ticket, b: Ticket) {
  const stamp = (ticket: Ticket) => {
    const last = lastMessage(ticket);
    return last ? `${last.date} ${last.time}` : "";
  };
  return stamp(b).localeCompare(stamp(a));
}

export function matchesTicket(ticket: Ticket, query: string) {
  const q = query.trim().toLowerCase();
  if (!q) return true;
  return [ticket.id, ticket.subject, ticket.requester, ticket.company].some((text) =>
    text.toLowerCase().includes(q),
  );
}
