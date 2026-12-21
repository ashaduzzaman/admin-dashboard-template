"use client";

import { type LucideIcon, PlusIcon } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

export interface RadialAction {
  label: string;
  href: string;
  icon: LucideIcon;
  primary?: boolean;
}

interface RadialMenuProps {
  actions: RadialAction[];
  /** "floating": bottom right of the screen. "docked": a tab of the bottom bar. */
  dock?: "floating" | "docked";
}

const ITEM = 44;
const MAX_STEP_DEG = 24;
const MAX_SPAN_DEG = 100;
const SPRING = { type: "spring", stiffness: 300, damping: 20 } as const;

/** A round "add" button whose actions fan out in an arc. */
export function RadialMenu({ actions, dock = "floating" }: RadialMenuProps) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!ref.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const docked = dock === "docked";
  // Docked has room on both sides and fans straight up; floating sits at the
  // right edge and fans towards the upper left.
  const center = docked ? -90 : -135;
  const count = actions.length;
  const span = count > 1 ? Math.min(MAX_SPAN_DEG, MAX_STEP_DEG * (count - 1)) : 0;
  const step = count > 1 ? span / (count - 1) : 0;
  const radius = 115 + Math.max(0, count - 3) * 16;
  const label = open ? "Close quick actions" : "Open quick actions";

  const fan = (
    <AnimatePresence>
      {open &&
        actions.map((action, index) => {
          const angle = ((center - span / 2 + step * index) * Math.PI) / 180;
          const x = Math.cos(angle) * radius;
          const y = Math.sin(angle) * radius;
          const Icon = action.icon;
          const hidden = reduceMotion ? { opacity: 0, x, y } : { opacity: 0, scale: 0, x: 0, y: 0 };
          return (
            <motion.button
              key={action.label}
              type="button"
              title={action.label}
              aria-label={action.label}
              onClick={() => {
                setOpen(false);
                router.push(action.href);
              }}
              initial={hidden}
              animate={{ opacity: 1, scale: 1, x, y }}
              exit={hidden}
              transition={{ ...SPRING, delay: reduceMotion ? 0 : index * 0.025 }}
              style={{ width: ITEM, height: ITEM, marginLeft: -ITEM / 2, marginTop: -ITEM / 2 }}
              className={cn(
                "absolute top-1/2 left-1/2 flex items-center justify-center rounded-full border shadow-lg",
                action.primary
                  ? "border-transparent bg-primary text-primary-foreground"
                  : "bg-card text-primary-text",
              )}
            >
              <Icon className="size-5" aria-hidden="true" />
            </motion.button>
          );
        })}
    </AnimatePresence>
  );

  if (docked) {
    return (
      <div ref={ref} className="relative flex items-center justify-center">
        {fan}
        <button
          type="button"
          onClick={() => setOpen((current) => !current)}
          aria-label={label}
          aria-expanded={open}
          className={cn(
            "relative z-10 flex min-h-10 w-full flex-col items-center justify-center gap-1",
            open ? "text-primary-text" : "text-muted-foreground",
          )}
        >
          <span
            className={cn(
              "flex h-6 w-14 items-center justify-center rounded-2xl",
              open && "bg-primary-text/15",
            )}
          >
            <PlusIcon
              className={cn("size-6 transition-transform", open && "rotate-45")}
              aria-hidden="true"
            />
          </span>
          <span className="text-xs leading-4 font-semibold">Add</span>
        </button>
      </div>
    );
  }

  return (
    <div
      ref={ref}
      className="fixed right-6 bottom-[max(1.5rem,calc(env(safe-area-inset-bottom,0px)+1rem))] z-30 size-14"
    >
      {fan}
      <motion.button
        type="button"
        onClick={() => setOpen((current) => !current)}
        aria-label={label}
        aria-expanded={open}
        whileTap={reduceMotion ? undefined : { scale: 0.92 }}
        animate={{ rotate: open ? 45 : 0 }}
        transition={SPRING}
        className="relative z-10 flex size-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-xl"
      >
        <PlusIcon className="size-6" aria-hidden="true" />
      </motion.button>
    </div>
  );
}
