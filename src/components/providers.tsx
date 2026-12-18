"use client";

import { type ReactNode, useEffect } from "react";
import { Toaster } from "@/components/ui/toast";
import { TooltipProvider } from "@/components/ui/tooltip";
import { NotificationsProvider } from "@/context/notifications";
import { installDateHint } from "@/lib/date-hint";

export function Providers({ children }: { children: ReactNode }) {
  useEffect(() => {
    installDateHint(document);
  }, []);

  return (
    <TooltipProvider>
      <Toaster>
        <NotificationsProvider>{children}</NotificationsProvider>
      </Toaster>
    </TooltipProvider>
  );
}
