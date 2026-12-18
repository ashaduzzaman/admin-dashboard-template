"use client";

import { ArrowLeftIcon, PrinterIcon } from "lucide-react";
import Link from "next/link";
import { Logo } from "@/components/layout/logo";
import { Button } from "@/components/ui/button";
import { site } from "@/config/site";
import { orderStore } from "@/data/orders";
import { useStore } from "@/hooks/use-store";
import { orderStatus, orderTotal } from "@/lib/commerce";
import { formatCurrency, formatDate } from "@/lib/format";

export function OrderDocument({ id }: { id: string }) {
  const order = useStore(orderStore).find((entry) => entry.id === id);

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap justify-between gap-2 print:hidden">
        <Button variant="outline" nativeButton={false} render={<Link href="/orders" />}>
          <ArrowLeftIcon data-icon="inline-start" />
          Back to orders
        </Button>
        {order && (
          <Button onClick={() => window.print()}>
            <PrinterIcon data-icon="inline-start" />
            Print
          </Button>
        )}
      </div>

      {!order ? (
        <p>Order {id} was not found.</p>
      ) : (
        // Paper is always black on white, whatever the theme.
        <article className="flex flex-col gap-6 rounded-lg border border-neutral-300 bg-white p-6 text-black sm:p-10 print:rounded-none print:border-0 print:p-0">
          <header className="flex flex-wrap items-start justify-between gap-4 border-b border-neutral-300 pb-4">
            <div className="flex flex-col gap-1">
              {/* The wordmark would otherwise take the theme colour and vanish on paper. */}
              <Logo className="*:text-black" />
              <p className="text-sm">{site.name}</p>
            </div>
            <div className="text-right">
              <h1 className="text-2xl font-extrabold">Packing slip</h1>
              <p className="text-sm">
                {order.id} · {formatDate(order.date)}
              </p>
              <p className="text-sm">{orderStatus(order).label}</p>
            </div>
          </header>

          <address className="text-sm not-italic">
            <b>{order.customer}</b>
            <br />
            {order.address}
            <br />
            {order.email}
          </address>

          <table className="w-full text-sm">
            <caption className="sr-only">Items in {order.id}</caption>
            <thead>
              <tr className="border-b border-neutral-400 text-left">
                <th scope="col" className="py-2">
                  Item
                </th>
                <th scope="col" className="py-2 text-right">
                  Quantity
                </th>
                <th scope="col" className="py-2 text-right">
                  Price
                </th>
                <th scope="col" className="py-2 text-right">
                  Amount
                </th>
              </tr>
            </thead>
            <tbody>
              {order.lines.map((line) => (
                <tr key={line.name} className="border-b border-neutral-200">
                  <td className="py-2">{line.name}</td>
                  <td className="py-2 text-right tabular-nums">{line.quantity}</td>
                  <td className="py-2 text-right tabular-nums">{formatCurrency(line.price)}</td>
                  <td className="py-2 text-right tabular-nums">
                    {formatCurrency(line.quantity * line.price)}
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr>
                <th scope="row" colSpan={3} className="pt-3 text-right">
                  Total
                </th>
                <td className="pt-3 text-right font-bold tabular-nums">
                  {formatCurrency(orderTotal(order.lines))}
                </td>
              </tr>
            </tfoot>
          </table>

          <p className="pt-10 text-sm">Received by: ______________________________</p>
        </article>
      )}
    </div>
  );
}
