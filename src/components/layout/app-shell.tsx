import { type CSSProperties, type ReactNode, Suspense } from "react";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { AppSidebar } from "./app-sidebar";
import { BottomNav } from "./bottom-nav";
import { TopBar } from "./top-bar";

/** Sidebar, top bar and phone navigation around every signed-in page. */
export function AppShell({ children }: { children: ReactNode }) {
  return (
    <SidebarProvider style={{ "--sidebar-width": "15rem" } as CSSProperties}>
      <a
        href="#main-content"
        className="sr-only z-50 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Skip to main content
      </a>
      {/* These read the current path, which a page with a route parameter only
          knows at request time. */}
      <Suspense>
        <AppSidebar />
      </Suspense>
      <SidebarInset className="min-w-0">
        <TopBar />
        <div
          id="main-content"
          tabIndex={-1}
          className="flex flex-col gap-6 p-4 pb-28 focus-visible:outline-hidden md:p-8 print:p-0"
        >
          {children}
        </div>
      </SidebarInset>
      <Suspense>
        <BottomNav />
      </Suspense>
    </SidebarProvider>
  );
}
