"use client";

import { useSyncExternalStore } from "react";

const MINUTE = 60_000;
const subscribe = () => () => {};
// Rounded down, so two reads within one render agree.
const getSnapshot = () => Math.floor(Date.now() / MINUTE) * MINUTE;
const getServerSnapshot = () => null;

/**
 * The viewer's clock, or null while the page is rendered on the server: a time
 * written at build time would not match the browser's.
 */
export function useNow() {
  const time = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  return time === null ? null : new Date(time);
}
