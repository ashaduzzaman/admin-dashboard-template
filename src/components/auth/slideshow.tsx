"use client";

import { PauseIcon, PlayIcon } from "lucide-react";
import { useReducedMotion } from "motion/react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

const SLIDES = ["/slides/overview.svg", "/slides/team.svg", "/slides/workflow.svg"];
const SLIDE_MS = 5000;

/**
 * Pictures beside the sign-in form. They move on by themselves, can be paused,
 * and start paused for people who ask for less motion. Images load lazily, so a
 * screen that hides this panel never downloads them.
 */
export function Slideshow({ className }: { className?: string }) {
  const [index, setIndex] = useState(0);
  // null until the person presses play or pause.
  const [choice, setChoice] = useState<boolean | null>(null);
  const reduceMotion = useReducedMotion();
  const paused = choice ?? Boolean(reduceMotion);

  // Restarts whenever the picture changes, so a picked picture gets its full time.
  useEffect(() => {
    if (paused) return;
    const timer = window.setTimeout(() => setIndex((i) => (i + 1) % SLIDES.length), SLIDE_MS);
    return () => window.clearTimeout(timer);
  }, [index, paused]);

  const Toggle = paused ? PlayIcon : PauseIcon;

  return (
    <section
      aria-label="Slideshow"
      className={cn("relative overflow-hidden rounded-lg bg-muted", className)}
    >
      {SLIDES.map((src, i) => (
        <Image
          key={src}
          src={src}
          alt=""
          fill
          unoptimized
          className={cn(
            "object-cover transition-opacity duration-700 ease-out motion-reduce:transition-none",
            i === index ? "opacity-100" : "opacity-0",
          )}
        />
      ))}

      {/* A solid pill, so the controls read on any picture. */}
      <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center rounded-full border bg-card/90 px-1">
        {SLIDES.map((src, i) => (
          <button
            key={src}
            type="button"
            data-compact
            aria-label={`Show picture ${i + 1} of ${SLIDES.length}`}
            aria-pressed={i === index}
            onClick={() => setIndex(i)}
            className="flex size-8 items-center justify-center rounded-full"
          >
            <span
              aria-hidden="true"
              className={cn(
                "h-1.5 rounded-full transition-all motion-reduce:transition-none",
                i === index ? "w-6 bg-primary" : "w-2 bg-muted-foreground",
              )}
            />
          </button>
        ))}
        <button
          type="button"
          data-compact
          aria-label={paused ? "Play slideshow" : "Pause slideshow"}
          onClick={() => setChoice(!paused)}
          className="flex size-8 items-center justify-center rounded-full text-muted-foreground hover:text-foreground"
        >
          <Toggle className="size-4" aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}
