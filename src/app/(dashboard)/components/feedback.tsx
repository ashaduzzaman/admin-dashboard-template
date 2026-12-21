"use client";

import {
  CircleCheckIcon,
  InfoIcon,
  InboxIcon,
  OctagonXIcon,
  TriangleAlertIcon,
} from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import { Spinner } from "@/components/ui/spinner";
import { toast } from "@/components/ui/toast";
import { Demo, Section } from "./demo";

const ALERTS = [
  ["default", InfoIcon, "A new version is ready", "Reload when it suits you."],
  ["info", InfoIcon, "Scheduled maintenance", "Sunday from 02:00 to 03:00."],
  ["success", CircleCheckIcon, "Payment received", "A receipt is on its way."],
  ["warning", TriangleAlertIcon, "Your trial ends in 3 days", "Add a card to keep access."],
  ["destructive", OctagonXIcon, "Import failed", "Row 14 has no email address."],
] as const;

export function Feedback() {
  return (
    <Section id="feedback" title="Feedback">
      <Demo title="Alerts" wide className="flex-col items-stretch">
        {ALERTS.map(([variant, Icon, title, text]) => (
          <Alert key={variant} variant={variant}>
            <Icon />
            <AlertTitle>{title}</AlertTitle>
            <AlertDescription>{text}</AlertDescription>
          </Alert>
        ))}
      </Demo>
      <Demo title="Toasts">
        {(["success", "info", "warning", "error"] as const).map((type) => (
          <Button
            key={type}
            variant="outline"
            className="capitalize"
            onClick={() => toast.add({ title: `This is the ${type} message`, type })}
          >
            {type}
          </Button>
        ))}
        <Button
          variant="outline"
          onClick={() =>
            toast.add({
              title: "Draft saved",
              description: "It is kept until you reload.",
              type: "success",
            })
          }
        >
          With details
        </Button>
      </Demo>
      <Demo title="Loading" className="flex-col items-stretch">
        <div className="flex items-center gap-3">
          <Spinner />
          <Progress value={64} aria-label="Upload progress" className="flex-1" />
          <span className="text-sm text-muted-foreground tabular-nums">64%</span>
        </div>
        <div className="flex items-center gap-3">
          <Skeleton className="size-10 rounded-full" />
          <div className="flex flex-1 flex-col gap-2">
            <Skeleton className="h-4 w-2/3" />
            <Skeleton className="h-4 w-1/3" />
          </div>
        </div>
      </Demo>
      <Demo title="Empty state" wide className="block">
        <Empty className="border">
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <InboxIcon />
            </EmptyMedia>
            <EmptyTitle>Nothing here yet</EmptyTitle>
            <EmptyDescription>Say what will appear and how to make it happen.</EmptyDescription>
          </EmptyHeader>
          <EmptyContent>
            <Button onClick={() => toast.add({ title: "Created", type: "success" })}>
              Create the first one
            </Button>
          </EmptyContent>
        </Empty>
      </Demo>
    </Section>
  );
}
