"use client";

import type { KeyboardEvent, PointerEvent } from "react";

export const MIN_COLUMN_WIDTH = 72;
export const MAX_COLUMN_WIDTH = 640;

const clamp = (width: number) => Math.min(MAX_COLUMN_WIDTH, Math.max(MIN_COLUMN_WIDTH, width));

interface ColumnResizerProps {
  width: number;
  label: string;
  onChange: (width: number) => void;
  onReset: () => void;
}

// A drag handle on the right edge of a header cell (the cell must be positioned;
// sticky headers are). Double-click restores the default width. With the keyboard:
// left and right arrows (Shift for bigger steps), Enter for the default.
export function ColumnResizer({ width, label, onChange, onReset }: ColumnResizerProps) {
  function onKeyDown(event: KeyboardEvent) {
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      const step = event.shiftKey ? 64 : 16;
      onChange(clamp(width + (event.key === "ArrowRight" ? step : -step)));
    } else if (event.key === "Enter") {
      event.preventDefault();
      onReset();
    }
  }

  function onPointerDown(event: PointerEvent<HTMLSpanElement>) {
    event.preventDefault();
    const handle = event.currentTarget;
    const startX = event.clientX;
    const startWidth = width;
    handle.setPointerCapture(event.pointerId);

    const move = (next: globalThis.PointerEvent) =>
      onChange(clamp(Math.round(startWidth + next.clientX - startX)));
    const end = () => {
      handle.removeEventListener("pointermove", move);
      handle.removeEventListener("pointerup", end);
      handle.removeEventListener("pointercancel", end);
    };
    handle.addEventListener("pointermove", move);
    handle.addEventListener("pointerup", end);
    handle.addEventListener("pointercancel", end);
  }

  return (
    <span
      role="separator"
      aria-orientation="vertical"
      aria-label={label}
      aria-valuenow={width}
      aria-valuemin={MIN_COLUMN_WIDTH}
      aria-valuemax={MAX_COLUMN_WIDTH}
      tabIndex={0}
      title="Drag to resize, double-click to reset"
      onKeyDown={onKeyDown}
      onPointerDown={onPointerDown}
      onDoubleClick={onReset}
      className="absolute top-0 right-0 z-10 h-full w-2 cursor-col-resize touch-none hover:bg-primary/40 focus-visible:bg-primary/60 active:bg-primary/60"
    />
  );
}
