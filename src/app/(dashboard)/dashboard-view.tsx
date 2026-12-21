"use client";

import { AttentionPanel } from "@/components/dashboard/attention-panel";
import { GroupedStatCard } from "@/components/dashboard/grouped-stat-card";
import { ModuleCard } from "@/components/dashboard/module-card";
import { ShortcutGroup } from "@/components/dashboard/shortcuts";
import { RadialMenu } from "@/components/layout/radial-menu";
import { quickActions } from "@/config/navigation";
import { shortcutGroups } from "@/data/dashboard";
import { useDashboard } from "@/hooks/use-dashboard";
import { useNow } from "@/hooks/use-now";
import { useSession } from "@/hooks/use-session";
import { greetingFor } from "@/lib/greeting";

function SectionHeading({ children }: { children: string }) {
  return (
    <h2 className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">
      {children}
    </h2>
  );
}

export function DashboardView() {
  const now = useNow();
  const { user } = useSession();
  const firstName = user?.name.split(" ")[0];
  const { attentionItems, moduleCards, statGroups } = useDashboard();
  const open = attentionItems.filter((item) => item.value > 0);
  const openTotal = open.reduce((sum, item) => sum + item.value, 0);
  const urgent = open.some((item) => item.severity === "error");

  return (
    <div className="flex flex-col gap-6 md:pb-16">
      <header className="flex flex-col gap-1">
        {/* The min height keeps the line from jumping when the date is filled in. */}
        <p className="min-h-4 text-xs font-semibold tracking-wider text-muted-foreground uppercase">
          {now?.toLocaleDateString("en-US", {
            weekday: "long",
            month: "long",
            day: "numeric",
            year: "numeric",
          })}
        </p>
        <h1 className="text-2xl font-extrabold tracking-tight md:text-3xl">
          {now ? greetingFor(now) : "Welcome"}
          {firstName ? `, ${firstName}` : ""}
        </h1>
        <p className="text-sm text-muted-foreground">
          {openTotal === 0 ? (
            <span className="font-semibold text-success">Everything is clear.</span>
          ) : (
            <>
              <strong className={urgent ? "text-destructive" : "text-warning"}>
                {openTotal} open items
              </strong>{" "}
              need action: {open.map((item) => item.area).join(", ")}.
            </>
          )}
        </p>
      </header>

      <div className="flex flex-wrap gap-x-8 gap-y-4">
        {shortcutGroups.map((group) => (
          <ShortcutGroup key={group.title} {...group} />
        ))}
      </div>

      <AttentionPanel items={attentionItems} />

      <section className="flex flex-col gap-3">
        <SectionHeading>Modules</SectionHeading>
        <div className="grid grid-cols-1 items-start gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {moduleCards.map((card) => (
            <ModuleCard key={card.title} {...card} />
          ))}
        </div>
      </section>

      <section className="flex flex-col gap-3">
        <SectionHeading>At a glance</SectionHeading>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {statGroups.map((card) => (
            <GroupedStatCard key={card.title} {...card} />
          ))}
        </div>
      </section>

      {/* Phones have the same actions under "Add" in the bottom bar. */}
      <div className="hidden md:block">
        <RadialMenu actions={quickActions} />
      </div>
    </div>
  );
}
