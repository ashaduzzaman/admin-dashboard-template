import Link from "next/link";
import { SearchField } from "@/components/data/search-field";
import { Badge } from "@/components/ui/badge";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { formatShortDate } from "@/lib/format";
import { lastMessage, type Ticket, TICKET_STATE_LABELS, ticketState } from "@/lib/tickets";
import { cn } from "@/lib/utils";

export type TicketFilter = "open" | "waiting" | "closed";

const FILTERS: { value: TicketFilter; label: string }[] = [
  { value: "open", label: "Open" },
  { value: "waiting", label: "Waiting" },
  { value: "closed", label: "Closed" },
];

export const STATE_BADGE = {
  waiting: "warning",
  answered: "success",
  closed: "secondary",
} as const;

interface TicketListProps {
  tickets: Ticket[];
  selectedId?: string;
  query: string;
  onQuery: (query: string) => void;
  filter: TicketFilter;
  onFilter: (filter: TicketFilter) => void;
  className?: string;
}

export function TicketList({
  tickets,
  selectedId,
  query,
  onQuery,
  filter,
  onFilter,
  className,
}: TicketListProps) {
  return (
    <section
      aria-label="Tickets"
      className={cn(
        "flex min-h-0 w-full min-w-0 flex-col overflow-hidden rounded-xl border bg-card lg:w-96 lg:shrink-0",
        className,
      )}
    >
      <div className="flex flex-col gap-3 border-b p-3">
        <SearchField
          value={query}
          onChange={onQuery}
          placeholder="Search tickets"
          className="md:max-w-none"
        />
        <ToggleGroup
          aria-label="Show tickets"
          variant="outline"
          value={[filter]}
          onValueChange={(value) => value[0] && onFilter(value[0] as TicketFilter)}
          className="w-full"
        >
          {FILTERS.map((entry) => (
            <ToggleGroupItem key={entry.value} value={entry.value} className="flex-1">
              {entry.label}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
      </div>

      {tickets.length === 0 ? (
        <p className="p-6 text-center text-sm text-muted-foreground">No tickets match.</p>
      ) : (
        <ul className="min-h-0 flex-1 divide-y md:overflow-y-auto">
          {tickets.map((ticket) => {
            const state = ticketState(ticket);
            const last = lastMessage(ticket);
            return (
              <li key={ticket.id}>
                <Link
                  href={`/inbox?ticket=${ticket.id}`}
                  scroll={false}
                  aria-current={ticket.id === selectedId ? "true" : undefined}
                  className={cn(
                    "flex flex-col gap-1 p-3 transition-colors hover:bg-muted/40 focus-visible:-outline-offset-2",
                    ticket.id === selectedId && "bg-muted/70",
                  )}
                >
                  <span className="flex items-center justify-between gap-2">
                    <span
                      className={cn(
                        "truncate text-sm",
                        state === "waiting" ? "font-bold" : "font-medium",
                      )}
                    >
                      {ticket.subject}
                    </span>
                    {last && (
                      <span className="shrink-0 text-xs text-muted-foreground">
                        {formatShortDate(last.date)}
                      </span>
                    )}
                  </span>
                  <span className="truncate text-sm text-muted-foreground">{last?.text}</span>
                  <span className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                    <Badge variant={STATE_BADGE[state]}>{TICKET_STATE_LABELS[state]}</Badge>
                    {ticket.priority === "High" && <Badge variant="destructive">High</Badge>}
                    <span className="truncate">
                      {ticket.id} · {ticket.requester}
                    </span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
