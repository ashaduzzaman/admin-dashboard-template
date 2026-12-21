"use client";

import { LayoutDashboardIcon, LogOutIcon } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { quickActions } from "@/config/navigation";
import { signOut } from "@/lib/session";
import { cn } from "@/lib/utils";
import { RadialMenu } from "./radial-menu";

/** Phones only: Home, quick actions, Sign out. */
export function BottomNav() {
  const pathname = usePathname();
  const router = useRouter();
  const home = pathname === "/";

  return (
    <nav
      aria-label="Primary"
      className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-3 items-center border-t bg-card px-3 pt-2 pb-[calc(12px+env(safe-area-inset-bottom,0px))] shadow-[0_-8px_24px_rgb(0_0_0/0.12)] md:hidden print:hidden"
    >
      <Link
        href="/"
        aria-current={home ? "page" : undefined}
        className={cn(
          "flex min-h-10 flex-col items-center justify-center gap-1",
          home ? "text-primary-text" : "text-muted-foreground",
        )}
      >
        <span
          className={cn(
            "flex h-6 w-14 items-center justify-center rounded-2xl",
            home && "bg-primary-text/15",
          )}
        >
          <LayoutDashboardIcon className="size-6" aria-hidden="true" />
        </span>
        <span className="text-xs leading-4 font-semibold">Home</span>
      </Link>

      <RadialMenu dock="docked" actions={quickActions} />

      <button
        type="button"
        onClick={() => {
          signOut();
          router.push("/login");
        }}
        className="flex min-h-10 flex-col items-center justify-center gap-1 text-destructive"
      >
        <span className="flex h-6 w-14 items-center justify-center">
          <LogOutIcon className="size-6" aria-hidden="true" />
        </span>
        <span className="text-xs leading-4 font-semibold">Sign out</span>
      </button>
    </nav>
  );
}
