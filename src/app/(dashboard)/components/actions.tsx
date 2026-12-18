"use client";

import {
  BoldIcon,
  ChevronDownIcon,
  CopyIcon,
  DownloadIcon,
  ItalicIcon,
  PlusIcon,
  Trash2Icon,
  UnderlineIcon,
} from "lucide-react";
import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Spinner } from "@/components/ui/spinner";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { Demo, Section } from "./demo";

const BUTTONS = [
  "default",
  "secondary",
  "outline",
  "ghost",
  "destructive",
  "soft-destructive",
  "success",
  "warning",
  "link",
] as const;

const BADGES = [
  "default",
  "primary",
  "secondary",
  "success",
  "warning",
  "destructive",
  "info",
  "outline",
  "count",
] as const;

export function Actions() {
  const [format, setFormat] = useState<string[]>(["bold"]);

  return (
    <Section id="actions" title="Actions">
      <Demo title="Buttons" wide>
        {BUTTONS.map((variant) => (
          <Button key={variant} variant={variant} className="capitalize">
            {variant.replace("-", " ")}
          </Button>
        ))}
      </Demo>
      <Demo title="Sizes, icons and states">
        <Button size="xs">Extra small</Button>
        <Button size="sm">Small</Button>
        <Button size="lg">
          <PlusIcon data-icon="inline-start" />
          Large
        </Button>
        <Button size="icon" variant="outline" aria-label="Download">
          <DownloadIcon />
        </Button>
        <Button disabled>
          <Spinner data-icon="inline-start" />
          Saving
        </Button>
      </Demo>
      <Demo title="Badges">
        {BADGES.map((variant) => (
          <Badge
            key={variant}
            variant={variant}
            className={variant === "count" ? "" : "capitalize"}
          >
            {variant === "count" ? "3" : variant}
          </Badge>
        ))}
      </Demo>
      <Demo title="Menu and tooltip">
        <DropdownMenu>
          <DropdownMenuTrigger render={<Button variant="outline" />}>
            Actions
            <ChevronDownIcon data-icon="inline-end" />
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-48">
            <DropdownMenuGroup>
              <DropdownMenuLabel>Record</DropdownMenuLabel>
              <DropdownMenuItem>
                <CopyIcon />
                Duplicate
              </DropdownMenuItem>
              <DropdownMenuItem>
                <DownloadIcon />
                Export
              </DropdownMenuItem>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuItem variant="destructive">
              <Trash2Icon />
              Delete
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
        <Tooltip>
          <TooltipTrigger render={<Button variant="ghost" />}>Hover or focus me</TooltipTrigger>
          <TooltipContent>A short explanation</TooltipContent>
        </Tooltip>
      </Demo>
      <Demo title="Toggle group">
        <ToggleGroup
          aria-label="Text style"
          variant="outline"
          multiple
          value={format}
          onValueChange={setFormat}
        >
          <ToggleGroupItem value="bold" aria-label="Bold">
            <BoldIcon />
          </ToggleGroupItem>
          <ToggleGroupItem value="italic" aria-label="Italic">
            <ItalicIcon />
          </ToggleGroupItem>
          <ToggleGroupItem value="underline" aria-label="Underline">
            <UnderlineIcon />
          </ToggleGroupItem>
        </ToggleGroup>
      </Demo>
    </Section>
  );
}
