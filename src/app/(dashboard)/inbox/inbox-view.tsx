"use client";

import { MessagesSquareIcon } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { PageHeader } from "@/components/data/page-header";
import { Empty, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty";
import { ticketStore } from "@/data/tickets";
import { useStore } from "@/hooks/use-store";
import { byActivity, matchesTicket, ticketState } from "@/lib/tickets";
import { cn } from "@/lib/utils";
import { TicketList, type TicketFilter } from "./ticket-list";
import { TicketThread } from "./ticket-thread";

export function InboxView() {
  const tickets = useStore(ticketStore);
  const openId = useSearchParams().get("ticket");
  const selected = tickets.find((ticket) => ticket.id === openId);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<TicketFilter>("open");

  const rows = tickets
    .filter((ticket) => {
      const state = ticketState(ticket);
      return filter === "open" ? state !== "closed" : state === filter;
    })
    .filter((ticket) => matchesTicket(ticket, query))
    .sort(byActivity);

  return (
    // From md the panes fill the window and scroll on their own.
    <div
      className={cn(
        "flex flex-col gap-4 md:h-[calc(100dvh-8rem-1px-env(safe-area-inset-top,0px))] md:gap-6",
        // A phone shows one pane at a time, sized to sit above the bottom bar.
        selected && "h-[calc(100dvh-12rem-1px-env(safe-area-inset-top,0px))]",
      )}
    >
      <div className={cn(selected && "sr-only lg:not-sr-only")}>
        <PageHeader title="Inbox" description="Tickets from customers and colleagues" />
      </div>

      <div className="flex min-h-0 flex-1 gap-5">
        <TicketList
          className={cn(selected && "hidden lg:flex")}
          tickets={rows}
          selectedId={selected?.id}
          query={query}
          onQuery={setQuery}
          filter={filter}
          onFilter={setFilter}
        />

        {selected ? (
          // Keyed: a new ticket starts with an empty reply box.
          <TicketThread key={selected.id} ticket={selected} />
        ) : (
          <Empty className="hidden border lg:flex">
            <EmptyHeader>
              <EmptyMedia variant="icon">
                <MessagesSquareIcon />
              </EmptyMedia>
              <EmptyTitle>Pick a ticket to read it here</EmptyTitle>
            </EmptyHeader>
          </Empty>
        )}
      </div>
    </div>
  );
}
