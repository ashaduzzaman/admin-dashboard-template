"use client";

import { useSyncExternalStore } from "react";
import type { Store } from "@/lib/store";

/** The rows of a store, re-rendering when they change. */
export function useStore<T extends { id: string }>(store: Store<T>) {
  return useSyncExternalStore(store.subscribe, store.get, store.initial);
}
