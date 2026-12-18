import type { LucideIcon } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export interface Shortcut {
  label: string;
  href: string;
  icon: LucideIcon;
  /** Filled button for the one thing people do most. */
  primary?: boolean;
}

/** Large tiles for the everyday actions, grouped under a small heading. */
export function ShortcutGroup({ title, shortcuts }: { title: string; shortcuts: Shortcut[] }) {
  return (
    <section aria-label={title} className="flex min-w-0 flex-col gap-2">
      <h2 className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">
        {title}
      </h2>
      <ul className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
        {shortcuts.map(({ label, href, icon: Icon, primary }) => (
          <li key={label} className="min-w-0">
            <Link
              href={href}
              className={cn(
                "flex min-h-11 items-center gap-2 rounded-lg border px-4 py-2.5 text-sm font-semibold transition-all",
                primary
                  ? "border-transparent bg-primary text-primary-foreground hover:brightness-110"
                  : "bg-card hover:border-primary-text",
              )}
            >
              <Icon
                className={cn("size-4.5 shrink-0", !primary && "text-primary-text")}
                aria-hidden="true"
              />
              <span className="min-w-0 truncate">{label}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
