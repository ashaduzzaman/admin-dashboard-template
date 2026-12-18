import { site } from "@/config/site";
import { cn } from "@/lib/utils";

/** Replace the mark with your own logo; keep it square. */
export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("flex items-center gap-2", className)}>
      <svg viewBox="0 0 32 32" className="size-7 shrink-0" aria-hidden="true">
        <rect width="32" height="32" rx="8" fill="var(--primary)" />
        <path d="M16 7l8 18h-4.4L16 16.4 12.4 25H8z" fill="var(--primary-foreground)" />
        <rect x="13" y="19.5" width="6" height="2.6" rx="1.3" fill="var(--primary-foreground)" />
      </svg>
      <span className="text-base font-semibold tracking-wider text-foreground uppercase">
        {site.shortName}
      </span>
    </span>
  );
}
