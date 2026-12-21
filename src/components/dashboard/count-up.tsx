"use client";

import { animate, useReducedMotion } from "motion/react";
import { useLayoutEffect, useRef } from "react";
import { formatNumber } from "@/lib/format";

/** A number that counts up to its value. */
export function CountUp({ value, className }: { value: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const shown = useRef(0);
  const reduceMotion = useReducedMotion();

  useLayoutEffect(() => {
    const node = ref.current;
    if (!node) return;
    const write = (next: number) => {
      shown.current = next;
      node.textContent = formatNumber(Math.round(next));
    };
    if (reduceMotion) {
      write(value);
      return;
    }
    write(shown.current);
    const controls = animate(shown.current, value, {
      duration: 0.8,
      ease: "easeOut",
      onUpdate: write,
    });
    return () => controls.stop();
  }, [value, reduceMotion]);

  return (
    <span ref={ref} className={className}>
      {formatNumber(value)}
    </span>
  );
}
