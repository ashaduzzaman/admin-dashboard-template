import type { ReactNode } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

/** A titled group of examples that the links at the top jump to. */
export function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="flex scroll-mt-24 flex-col gap-3">
      <h2 id={`${id}-title`} className="text-lg font-bold">
        {title}
      </h2>
      <div className="grid gap-3 lg:grid-cols-2">{children}</div>
    </section>
  );
}

export function Demo({
  title,
  wide,
  className,
  children,
}: {
  title: string;
  /** Takes the whole row. */
  wide?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <Card size="sm" className={cn("min-w-0", wide && "lg:col-span-2")}>
      <CardHeader>
        <CardTitle>
          <h3 className="text-sm font-semibold">{title}</h3>
        </CardTitle>
      </CardHeader>
      <CardContent className={cn("flex flex-wrap items-center gap-3", className)}>
        {children}
      </CardContent>
    </Card>
  );
}
