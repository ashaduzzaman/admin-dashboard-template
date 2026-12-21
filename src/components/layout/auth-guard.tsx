"use client";

import { useRouter } from "next/navigation";
import { type ReactNode, useEffect } from "react";
import { useSession } from "@/hooks/use-session";
import { ShellSkeleton } from "./shell-skeleton";

// Keeps signed-out visitors out of the dashboard pages. This runs in the browser
// and suits the demo session only: with a real API, check the session on the
// server (see "Connecting a real API" in the README).
export function AuthGuard({ children }: { children: ReactNode }) {
  const { status } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (status === "signed-out") router.replace("/login");
  }, [status, router]);

  if (status !== "signed-in") return <ShellSkeleton />;
  return children;
}
