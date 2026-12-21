import type { Metadata } from "next";
import { Suspense } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { productStore } from "@/data/products";
import { ProductDetail } from "./product-detail";

export const metadata: Metadata = { title: "Product" };

// The sample products are built ahead of time; ones added later render on demand.
export function generateStaticParams() {
  return productStore.initial().map((product) => ({ id: product.id }));
}

export default function ProductPage({ params }: PageProps<"/products/[id]">) {
  return (
    <Suspense fallback={<Skeleton className="h-96 w-full rounded-xl" />}>
      {params.then(({ id }) => (
        <ProductDetail id={id} />
      ))}
    </Suspense>
  );
}
