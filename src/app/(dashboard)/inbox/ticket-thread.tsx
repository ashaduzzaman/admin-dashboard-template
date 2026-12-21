"use client";

import { ArrowLeftIcon, CheckIcon, RotateCcwIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Fragment, useState } from "react";
import { SelectMenu } from "@/components/data/select-menu";
import {
  Attachment,
  AttachmentGroup,
  AttachmentMedia,
  AttachmentTrigger,
} from "@/components/ui/attachment";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Bubble, BubbleContent } from "@/components/ui/bubble";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Marker, MarkerContent } from "@/components/ui/marker";
import { Message, MessageAvatar, MessageContent, MessageHeader } from "@/components/ui/message";
import {
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerProvider,
  MessageScrollerViewport,
} from "@/components/ui/message-scroller";
import { toast } from "@/components/ui/toast";
import { ticketStore } from "@/data/tickets";
import { userStore } from "@/data/users";
import { useSession } from "@/hooks/use-session";
import { useStore } from "@/hooks/use-store";
import { formatDate, initials } from "@/lib/format";
import { type Ticket, TICKET_STATE_LABELS, type TicketMessage, ticketState } from "@/lib/tickets";
import { Composer, type ReplyDraft } from "./composer";
import { STATE_BADGE } from "./ticket-list";
import { replyStamp } from "./reply-stamp";

type Photo = NonNullable<TicketMessage["photos"]>[number];

export function TicketThread({ ticket }: { ticket: Ticket }) {
  const { user } = useSession();
  const users = useStore(userStore);
  const [viewing, setViewing] = useState<Photo | null>(null);
  const state = ticketState(ticket);
  const me = user?.name ?? "You";

  function reply({ text, photos }: ReplyDraft) {
    const message: TicketMessage = {
      id: crypto.randomUUID(),
      side: "us",
      author: me,
      text,
      photos,
      ...replyStamp(ticket),
    };
    ticketStore.update(ticket.id, {
      messages: [...ticket.messages, message],
      // Answering an unclaimed ticket takes it.
      assignee: ticket.assignee || me,
    });
  }

  function setClosed(closed: boolean) {
    ticketStore.update(ticket.id, { closed });
    toast.add({ title: `${ticket.id} ${closed ? "closed" : "reopened"}`, type: "success" });
  }

  const assignees = users.filter((entry) => entry.status === "Active").map((entry) => entry.name);

  return (
    <section
      aria-label={`Ticket ${ticket.id}`}
      className="flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden rounded-xl border bg-card"
    >
      <header className="flex flex-col gap-3 border-b p-3">
        <div className="flex items-start gap-2">
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
            aria-label="Back to tickets"
            nativeButton={false}
            render={<Link href="/inbox" scroll={false} />}
          >
            <ArrowLeftIcon />
          </Button>
          <div className="min-w-0 flex-1">
            <h2 className="text-base font-bold">{ticket.subject}</h2>
            <p className="truncate text-xs text-muted-foreground">
              {ticket.id} · {ticket.requester}, {ticket.company}
            </p>
          </div>
          <Badge variant={STATE_BADGE[state]}>{TICKET_STATE_LABELS[state]}</Badge>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <SelectMenu
            label="Assigned to"
            value={ticket.assignee}
            onChange={(assignee) => ticketStore.update(ticket.id, { assignee })}
            options={[
              { value: "", label: "Unassigned" },
              ...assignees.map((name) => ({ value: name, label: name })),
            ]}
            className="w-40"
          />
          <SelectMenu
            label="Priority"
            value={ticket.priority}
            onChange={(priority) =>
              ticketStore.update(ticket.id, { priority: priority as Ticket["priority"] })
            }
            options={["Low", "Normal", "High"].map((value) => ({
              value,
              label: `${value} priority`,
            }))}
            className="w-40"
          />
          <Button variant="outline" onClick={() => setClosed(!ticket.closed)}>
            {ticket.closed ? (
              <RotateCcwIcon data-icon="inline-start" />
            ) : (
              <CheckIcon data-icon="inline-start" />
            )}
            {ticket.closed ? "Reopen" : "Close"}
          </Button>
        </div>
      </header>

      <MessageScrollerProvider autoScroll defaultScrollPosition="end">
        <MessageScroller className="min-h-0 flex-1">
          <MessageScrollerViewport>
            <MessageScrollerContent className="gap-4 p-3">
              {ticket.messages.map((message, index) => (
                <Fragment key={message.id}>
                  {ticket.messages[index - 1]?.date !== message.date && (
                    <Marker variant="separator">
                      <MarkerContent>{formatDate(message.date)}</MarkerContent>
                    </Marker>
                  )}
                  <MessageScrollerItem messageId={message.id}>
                    <ChatMessage message={message} onOpenPhoto={setViewing} />
                  </MessageScrollerItem>
                </Fragment>
              ))}
            </MessageScrollerContent>
          </MessageScrollerViewport>
          <MessageScrollerButton />
        </MessageScroller>
      </MessageScrollerProvider>

      <div className="border-t p-3">
        {ticket.closed ? (
          <p className="text-center text-sm text-muted-foreground">
            This ticket is closed. Reopen it to reply.
          </p>
        ) : (
          <Composer onSend={reply} />
        )}
      </div>

      <Dialog open={viewing !== null} onOpenChange={(open) => !open && setViewing(null)}>
        <DialogContent className="sm:max-w-2xl">
          <DialogHeader>
            <DialogTitle>{viewing?.name}</DialogTitle>
          </DialogHeader>
          {viewing && (
            <Image
              src={viewing.url}
              alt={viewing.name}
              width={960}
              height={720}
              unoptimized
              className="max-h-[70dvh] w-full rounded-lg object-contain"
            />
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}

function ChatMessage({
  message,
  onOpenPhoto,
}: {
  message: TicketMessage;
  onOpenPhoto: (photo: Photo) => void;
}) {
  const mine = message.side === "us";
  const align = mine ? "end" : "start";
  return (
    <Message align={align}>
      <MessageAvatar>
        <Avatar>
          <AvatarFallback>{initials(message.author)}</AvatarFallback>
        </Avatar>
      </MessageAvatar>
      <MessageContent className="gap-1">
        <MessageHeader>
          {message.author} · {message.time}
        </MessageHeader>
        {message.text && (
          <Bubble align={align} variant={mine ? "default" : "secondary"}>
            <BubbleContent className="whitespace-pre-wrap">{message.text}</BubbleContent>
          </Bubble>
        )}
        {message.photos && message.photos.length > 0 && (
          <AttachmentGroup className="max-w-full">
            {message.photos.map((photo) => (
              <Attachment key={photo.id} orientation="vertical">
                <AttachmentMedia variant="image">
                  <Image src={photo.url} alt="" width={96} height={96} unoptimized />
                </AttachmentMedia>
                <AttachmentTrigger
                  aria-label={`Open ${photo.name}`}
                  onClick={() => onOpenPhoto(photo)}
                />
              </Attachment>
            ))}
          </AttachmentGroup>
        )}
      </MessageContent>
    </Message>
  );
}
