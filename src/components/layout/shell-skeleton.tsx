import { Skeleton } from "@/components/ui/skeleton";

const NAV_WIDTHS = ["85%", "60%", "70%", "50%", "90%", "65%"];

/** Shown while the app finds out who is signed in. Same geometry as the shell. */
export function ShellSkeleton() {
  return (
    <div className="flex min-h-screen w-full" aria-busy="true" role="status">
      <span className="sr-only">Loading</span>
      <div className="hidden w-60 shrink-0 flex-col gap-4 border-r bg-card p-3 md:flex">
        <Skeleton className="h-8 w-28" />
        {NAV_WIDTHS.map((width, index) => (
          <div key={index} className="flex min-h-10 items-center gap-2 px-3">
            <Skeleton className="size-5 shrink-0" />
            <Skeleton className="h-3.5" style={{ width }} />
          </div>
        ))}
      </div>
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex h-16 items-center justify-between border-b border-topbar-line bg-topbar px-4 md:px-8">
          <Skeleton className="size-11" />
          <div className="flex gap-1">
            <Skeleton className="size-11" />
            <Skeleton className="size-11" />
            <Skeleton className="size-11" />
          </div>
        </div>
        <div className="flex flex-col gap-6 p-4 md:p-8">
          <Skeleton className="h-8 w-56" />
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {[0, 1, 2, 3].map((index) => (
              <Skeleton key={index} className="h-24 rounded-xl" />
            ))}
          </div>
          <Skeleton className="h-48 rounded-xl" />
        </div>
      </div>
    </div>
  );
}
