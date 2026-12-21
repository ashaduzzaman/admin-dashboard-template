"use client";

import { ChevronUpIcon, LogOutIcon, SettingsIcon, UserIcon } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useSidebar } from "@/components/ui/sidebar";
import { demoUser } from "@/data/user";
import { useSession } from "@/hooks/use-session";
import { initials } from "@/lib/format";
import { signOut } from "@/lib/session";

export function UserMenu() {
  const router = useRouter();
  const { setOpenMobile } = useSidebar();
  const user = useSession().user ?? demoUser;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="group/user flex min-h-12 w-full items-center gap-2 rounded-lg px-2 py-2 text-left transition-colors hover:bg-muted/40 data-popup-open:bg-muted/40">
        <Avatar size="lg">
          <AvatarFallback>{initials(user.name)}</AvatarFallback>
        </Avatar>
        <span className="flex min-w-0 flex-col">
          <span className="truncate text-sm font-medium text-foreground">{user.name}</span>
          <span className="truncate text-xs text-muted-foreground">{user.role}</span>
        </span>
        <ChevronUpIcon
          className="ml-auto size-4.5 shrink-0 text-muted-foreground transition-transform group-data-popup-open/user:rotate-180"
          aria-hidden="true"
        />
      </DropdownMenuTrigger>
      <DropdownMenuContent side="top">
        <DropdownMenuGroup>
          <DropdownMenuLabel className="truncate">{user.email}</DropdownMenuLabel>
          <DropdownMenuItem render={<Link href="/profile" />} onClick={() => setOpenMobile(false)}>
            <UserIcon />
            Profile
          </DropdownMenuItem>
          <DropdownMenuItem render={<Link href="/settings" />} onClick={() => setOpenMobile(false)}>
            <SettingsIcon />
            Settings
          </DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuItem
            variant="destructive"
            onClick={() => {
              signOut();
              router.push("/login");
            }}
          >
            <LogOutIcon />
            Sign out
          </DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
