"use client";

import { useSyncExternalStore } from "react";
import { parseSession, sessionSnapshot, subscribeSession } from "@/lib/session";

// null on the server and during hydration: the browser has not been asked yet.
export function useSession() {
  const raw = useSyncExternalStore<string | null>(subscribeSession, sessionSnapshot, () => null);
  if (raw === null) return { status: "loading" as const, user: null };
  const user = parseSession(raw);
  return user
    ? { status: "signed-in" as const, user }
    : { status: "signed-out" as const, user: null };
}
