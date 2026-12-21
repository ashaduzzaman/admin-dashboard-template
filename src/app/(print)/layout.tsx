import type { ReactNode } from "react";
import { AuthGuard } from "@/components/layout/auth-guard";

// Documents for paper: signed in like the dashboard, but without its menus.
export default function PrintLayout({ children }: { children: ReactNode }) {
  return (
    <AuthGuard>
      <main className="mx-auto w-full max-w-3xl p-4 md:p-8 print:max-w-none print:p-0">
        {children}
      </main>
    </AuthGuard>
  );
}
