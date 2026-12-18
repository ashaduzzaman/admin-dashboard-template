"use client";

import { type ErrorProps, ErrorState } from "@/components/layout/error-state";

export default function RootError(props: ErrorProps) {
  return (
    <main className="flex min-h-dvh items-center justify-center p-4">
      <ErrorState {...props} />
    </main>
  );
}
