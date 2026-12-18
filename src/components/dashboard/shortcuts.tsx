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

/** A card of compact buttons for the everyday actions. */
export function ShortcutGroup({ title, shortcuts }: { title: string; shortcuts: Shortcut[] }) {
  return (
    <section
      aria-label={title}
      className="flex min-w-0 grow flex-col gap-2 rounded-xl border bg-card px-3 pt-2.5 pb-3"
    >
      <h2 className="text-xs font-semibold tracking-widest text-muted-foreground uppercase">
        {title}
      </h2>
      {/* Two columns on a phone, one wrapping line from sm up. */}
      <ul className="grid grid-cols-2 gap-1.5 sm:flex sm:flex-wrap">
        {shortcuts.map(({ label, href, icon: Icon, primary }) => (
          <li key={label} className="min-w-0">
            <Link
              href={href}
              className={cn(
                // Compact with a mouse; a min-h class beats the global touch rule, so repeat it here.
                "flex h-full min-h-9 items-center justify-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs leading-tight font-medium transition-[filter,border-color,background-color] pointer-coarse:min-h-11",
                primary
                  ? "border-primary bg-primary font-semibold text-primary-foreground hover:brightness-110"
                  : "bg-muted/50 hover:border-primary-text/60 hover:bg-primary/10",
              )}
            >
              <Icon
                className={cn("size-4 shrink-0", !primary && "text-primary-text")}
                aria-hidden="true"
              />
              <span>{label}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
