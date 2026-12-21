import type { ReactNode } from "react";
import { Slideshow } from "@/components/auth/slideshow";
import { ThemeToggle } from "@/components/layout/theme-toggle";

// From tablet width: pictures on the left, the form on the right.
export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <main className="relative flex min-h-screen w-full items-center justify-center overflow-hidden p-4">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute top-0 right-0 size-96 rounded-full bg-primary/5 blur-3xl" />
        <div className="absolute bottom-0 left-0 size-96 rounded-full bg-primary/5 blur-3xl" />
      </div>

      <div className="absolute top-4 right-4">
        <ThemeToggle />
      </div>

      <div className="relative w-full max-w-md rounded-xl border bg-card md:grid md:max-w-240 md:grid-cols-2 md:p-3">
        {/* The form comes first for the keyboard; the pictures are placed left of it. */}
        <div className="flex flex-col gap-7 p-8 md:mx-auto md:w-full md:max-w-md md:self-center">
          {children}
        </div>
        <Slideshow className="hidden md:order-first md:block lg:min-h-140" />
      </div>
    </main>
  );
}
