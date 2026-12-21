"use client";

import { type ErrorProps, ErrorState } from "@/components/layout/error-state";

/** Keeps the sidebar and top bar while one page has failed. */
export default function DashboardError(props: ErrorProps) {
  return <ErrorState {...props} />;
}
