"use client";

import { ChevronDownIcon, ChevronRightIcon } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  useSidebar,
} from "@/components/ui/sidebar";
import {
  activeHref,
  activeSectionKey,
  mainNav,
  type NavItem,
  navSections,
} from "@/config/navigation";
import { site } from "@/config/site";
import { useNavBadges } from "@/hooks/use-nav-badges";
import { cn } from "@/lib/utils";
import { Logo } from "./logo";
import { UserMenu } from "./user-menu";

function NavLink({ item, sub, current }: { item: NavItem; sub?: boolean; current: boolean }) {
  const { setOpenMobile } = useSidebar();
  const badge = useNavBadges()[item.href];
  const Icon = item.icon;
  return (
    <Link
      href={item.href}
      onClick={() => setOpenMobile(false)}
      aria-current={current ? "page" : undefined}
      className={cn(
        "flex min-h-10 items-center gap-2 rounded-lg py-2 pr-3 text-sm transition-colors",
        sub ? "pl-2 font-medium" : "pl-3 font-semibold",
        current
          ? "border-l-2 border-primary bg-muted/70 text-primary-text"
          : "text-muted-foreground hover:bg-muted/40 hover:text-foreground",
        // The 2 px marker of the current page eats into the padding, so nothing shifts.
        current && (sub ? "pl-1.5" : "pl-2.5"),
      )}
    >
      <Icon className={cn("shrink-0", sub ? "size-4.5" : "size-5")} aria-hidden="true" />
      <span className="min-w-0 flex-1 truncate">{item.label}</span>
      {badge ? (
        <span className="flex h-5 min-w-5 shrink-0 items-center justify-center rounded-full bg-danger px-1.5 text-xs font-semibold text-danger-foreground">
          <span aria-hidden="true">{badge > 9 ? "9+" : badge}</span>
          <span className="sr-only">, {badge} waiting</span>
        </span>
      ) : null}
    </Link>
  );
}

export function AppSidebar() {
  const pathname = usePathname();
  const current = activeHref(pathname);
  const { setOpenMobile } = useSidebar();

  // At most one section is open. Changing page opens the section it belongs to.
  const [open, setOpen] = useState(() => activeSectionKey(pathname));
  const [seenPath, setSeenPath] = useState(pathname);
  if (seenPath !== pathname) {
    setSeenPath(pathname);
    setOpen(activeSectionKey(pathname));
  }

  return (
    <Sidebar className="print:hidden">
      <SidebarHeader className="px-3 pt-safe">
        <Link
          href="/"
          onClick={() => setOpenMobile(false)}
          aria-label={`${site.name} home`}
          className="mt-1 flex min-h-11 items-center self-start rounded-lg px-2 py-1"
        >
          <Logo />
        </Link>
      </SidebarHeader>

      <SidebarContent className="gap-0 px-3 py-1">
        <nav aria-label="Main" className="flex flex-col gap-3">
          <ul className="flex flex-col gap-1">
            {mainNav.map((item) => (
              <li key={item.href}>
                <NavLink item={item} current={item.href === current} />
              </li>
            ))}
          </ul>

          <div role="group" aria-label="Sections" className="flex flex-col gap-1 border-t pt-2">
            {navSections.map((section) => {
              const expanded = open === section.key;
              const listId = `nav-section-${section.key}`;
              const Chevron = expanded ? ChevronDownIcon : ChevronRightIcon;
              return (
                <div key={section.key}>
                  <button
                    type="button"
                    onClick={() => setOpen(expanded ? null : section.key)}
                    aria-expanded={expanded}
                    aria-controls={listId}
                    className={cn(
                      "flex min-h-10 w-full items-center justify-between gap-2 rounded-lg px-3 py-2 text-left text-sm font-semibold transition-colors",
                      expanded
                        ? "bg-muted/40 text-foreground"
                        : "text-muted-foreground hover:bg-muted/40 hover:text-foreground",
                    )}
                  >
                    <span className="min-w-0 truncate">{section.title}</span>
                    <Chevron className="size-4.5 shrink-0" aria-hidden="true" />
                  </button>
                  {/* The line down the left ties the pages to their section. */}
                  <ul
                    id={listId}
                    className={expanded ? "mt-1 ml-3 flex flex-col gap-1 border-l pl-2" : "hidden"}
                  >
                    {section.items.map((item) => (
                      <li key={item.href}>
                        <NavLink sub item={item} current={item.href === current} />
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </nav>
      </SidebarContent>

      <SidebarFooter className="border-t px-3 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom,0px))]">
        <UserMenu />
      </SidebarFooter>
    </Sidebar>
  );
}
