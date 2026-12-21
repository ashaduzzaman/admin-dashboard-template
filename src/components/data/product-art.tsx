import {
  CpuIcon,
  GraduationCapIcon,
  HandshakeIcon,
  type LucideIcon,
  PackageIcon,
  AppWindowIcon,
} from "lucide-react";
import type { Category } from "@/data/products";
import { cn } from "@/lib/utils";

const ART: Record<Category, { icon: LucideIcon; color: string }> = {
  Hardware: { icon: CpuIcon, color: "var(--chart-1)" },
  Software: { icon: AppWindowIcon, color: "var(--chart-2)" },
  Services: { icon: HandshakeIcon, color: "var(--chart-3)" },
  Supplies: { icon: PackageIcon, color: "var(--chart-4)" },
  Training: { icon: GraduationCapIcon, color: "var(--chart-5)" },
};

/** Stands in for a product photo. Swap in next/image once you have pictures. */
export function ProductArt({ category, className }: { category: Category; className?: string }) {
  const { icon: Icon, color } = ART[category];

  return (
    <div
      aria-hidden="true"
      className={cn("flex items-center justify-center overflow-hidden", className)}
      style={{ color, background: `color-mix(in oklab, ${color} 16%, var(--card))` }}
    >
      <Icon className="size-2/5 max-h-20 max-w-20" strokeWidth={1.5} />
    </div>
  );
}
