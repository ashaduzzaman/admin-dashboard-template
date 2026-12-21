import type { Metadata } from "next";
import { Suspense } from "react";
import { orderStore } from "@/data/orders";
import { OrderDocument } from "./order-document";

export const metadata: Metadata = { title: "Print order" };

export function generateStaticParams() {
  return orderStore.initial().map((order) => ({ id: order.id }));
}

export default function PrintOrderPage({ params }: PageProps<"/orders/[id]/print">) {
  return (
    <Suspense fallback={<p>Loading…</p>}>
      {params.then(({ id }) => (
        <OrderDocument id={id} />
      ))}
    </Suspense>
  );
}
