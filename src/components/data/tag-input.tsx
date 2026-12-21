"use client";

import { XIcon } from "lucide-react";
import { type KeyboardEvent, useState } from "react";

interface TagInputProps {
  value: string[];
  onChange: (value: string[]) => void;
  /** What the field is for, read out by screen readers. */
  label: string;
  placeholder?: string;
  id?: string;
}

/** Free-text values added one at a time (Enter or comma), shown as removable chips. */
export function TagInput({ value, onChange, label, placeholder, id }: TagInputProps) {
  const [draft, setDraft] = useState("");

  function commit() {
    const tag = draft.trim();
    if (tag && !value.includes(tag)) onChange([...value, tag]);
    setDraft("");
  }

  function onKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "Enter" || event.key === ",") {
      event.preventDefault();
      commit();
    } else if (event.key === "Backspace" && draft === "" && value.length > 0) {
      onChange(value.slice(0, -1));
    }
  }

  return (
    <div className="flex min-h-10 flex-wrap items-center gap-2 rounded-lg border border-input bg-card px-3 py-1.5 focus-within:border-ring focus-within:outline-2 focus-within:outline-ring">
      {value.map((tag) => (
        <span
          key={tag}
          className="inline-flex max-w-full items-center gap-1 rounded-md bg-primary/10 px-2 py-1 text-xs font-medium text-primary-text"
        >
          <span className="break-all">{tag}</span>
          <button
            type="button"
            data-compact
            className="hover:text-destructive"
            aria-label={`Remove ${tag}`}
            onClick={() => onChange(value.filter((other) => other !== tag))}
          >
            <XIcon className="size-3.5" aria-hidden="true" />
          </button>
        </span>
      ))}
      <input
        id={id}
        aria-label={label}
        value={draft}
        onChange={(event) => setDraft(event.target.value)}
        onKeyDown={onKeyDown}
        onBlur={commit}
        placeholder={value.length === 0 ? placeholder : ""}
        className="min-w-30 flex-1 bg-transparent text-base focus-visible:outline-hidden md:text-sm"
      />
    </div>
  );
}
