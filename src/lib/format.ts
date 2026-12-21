// Fixed locale and time zone, so the server and the browser print the same text.

const DATE = new Intl.DateTimeFormat("en-US", {
  year: "numeric",
  month: "short",
  day: "numeric",
  timeZone: "UTC",
});

const SHORT_DATE = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  timeZone: "UTC",
});

const NUMBER = new Intl.NumberFormat("en-US");

const CURRENCY = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

const COMPACT_CURRENCY = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  notation: "compact",
  maximumFractionDigits: 1,
});

/** 48200 becomes "$48.2K". */
export function formatCompactCurrency(value: number) {
  return COMPACT_CURRENCY.format(value);
}

export function formatDate(value: string) {
  return DATE.format(new Date(value));
}

export function formatShortDate(value: string) {
  return SHORT_DATE.format(new Date(value));
}

export function formatNumber(value: number) {
  return NUMBER.format(value);
}

export function formatCurrency(value: number) {
  return CURRENCY.format(value);
}

export function formatFileSize(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function initials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]!.toUpperCase())
    .join("");
}
