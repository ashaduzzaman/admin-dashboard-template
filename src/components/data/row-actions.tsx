"use client";

import { EllipsisVerticalIcon, type LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export interface RowAction {
  label: string;
  icon: LucideIcon;
  onSelect: () => void;
  destructive?: boolean;
  disabled?: boolean;
}

/** The "more" menu at the end of a table row. */
export function RowActions({ label, actions }: { label: string; actions: RowAction[] }) {
  return (
    // Clicks stop here so that opening the menu does not also open the row.
    <div className="flex justify-end" onClick={(event) => event.stopPropagation()}>
      <DropdownMenu>
        <DropdownMenuTrigger render={<Button variant="ghost" size="icon-sm" aria-label={label} />}>
          <EllipsisVerticalIcon />
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-44">
          <DropdownMenuGroup>
            {actions.map(({ label: name, icon: Icon, onSelect, destructive, disabled }) => (
              <DropdownMenuItem
                key={name}
                variant={destructive ? "destructive" : "default"}
                disabled={disabled}
                onClick={onSelect}
              >
                <Icon />
                {name}
              </DropdownMenuItem>
            ))}
          </DropdownMenuGroup>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
