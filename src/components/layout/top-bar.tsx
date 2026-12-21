"use client";

import { MenuIcon } from "lucide-react";
import { NotificationsButton } from "@/components/notifications/notifications-button";
import { Button } from "@/components/ui/button";
import { useSidebar } from "@/components/ui/sidebar";
import { ContrastToggle, ThemeToggle } from "./theme-toggle";

export function TopBar() {
  const { toggleSidebar, isMobile, open, openMobile } = useSidebar();

  return (
    <header className="sticky top-0 z-30 border-b border-topbar-line bg-topbar pt-safe print:hidden">
      <div className="flex h-16 items-center justify-between gap-2 px-4 md:px-8">
        <Button
          variant="topbar"
          size="icon-lg"
          onClick={toggleSidebar}
          aria-label="Toggle sidebar"
          aria-expanded={isMobile ? openMobile : open}
          title="Toggle sidebar (Ctrl+B)"
        >
          <MenuIcon />
        </Button>
        <div className="flex items-center gap-1">
          <NotificationsButton />
          <ContrastToggle />
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
