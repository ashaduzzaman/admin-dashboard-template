"use client";

import { PrinterIcon } from "lucide-react";
import Link from "next/link";
import { ConfirmDialog } from "@/components/data/confirm-dialog";
import { Stepper } from "@/components/data/stepper";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { toast } from "@/components/ui/toast";
import { type Order, orderStore } from "@/data/orders";
import { ORDER_STAGES, orderStatus, orderTotal, STAGE_ACTIONS } from "@/lib/commerce";
import { formatCurrency, formatDate } from "@/lib/format";

interface OrderPanelProps {
  /** The panel is open while there is an order. */
  order: Order | null;
  cancelling: boolean;
  onCancellingChange: (cancelling: boolean) => void;
  onClose: () => void;
}

export function OrderPanel({ order, cancelling, onCancellingChange, onClose }: OrderPanelProps) {
  const status = order && orderStatus(order);
  const canMove = order && !order.cancelled && order.stage < ORDER_STAGES.length - 1;

  return (
    <>
      <Sheet open={order !== null} onOpenChange={(open) => !open && onClose()}>
        <SheetContent className="w-full gap-0 sm:max-w-md">
          {order && status && (
            <>
              <SheetHeader className="border-b">
                <SheetTitle>{order.id}</SheetTitle>
                <SheetDescription>
                  {order.customer} · {formatDate(order.date)}
                </SheetDescription>
              </SheetHeader>

              <div className="flex flex-1 flex-col gap-5 overflow-y-auto p-4">
                <div className="flex items-center justify-between gap-3">
                  <Badge variant={status.variant}>{status.label}</Badge>
                  <Button
                    variant="outline"
                    size="sm"
                    nativeButton={false}
                    render={<Link href={`/orders/${order.id}/print`} />}
                  >
                    <PrinterIcon data-icon="inline-start" />
                    Print
                  </Button>
                </div>

                {!order.cancelled && (
                  <Stepper
                    steps={[...ORDER_STAGES]}
                    // A delivered order has every step ticked.
                    current={order.stage >= 4 ? ORDER_STAGES.length : order.stage + 1}
                  />
                )}

                <ul className="divide-y rounded-lg border">
                  {order.lines.map((line) => (
                    <li key={line.name} className="flex justify-between gap-3 p-3 text-sm">
                      <span>
                        {line.quantity} × {line.name}
                      </span>
                      <span className="tabular-nums">
                        {formatCurrency(line.quantity * line.price)}
                      </span>
                    </li>
                  ))}
                  <li className="flex justify-between gap-3 p-3 text-sm font-bold">
                    <span>Total</span>
                    <span className="tabular-nums">{formatCurrency(orderTotal(order.lines))}</span>
                  </li>
                </ul>

                <address className="text-sm text-muted-foreground not-italic">
                  {order.address}
                  <br />
                  {order.email}
                </address>
              </div>

              {canMove && (
                <SheetFooter className="border-t pb-[max(1rem,env(safe-area-inset-bottom,0px))]">
                  <Button
                    onClick={() => {
                      const stage = order.stage + 1;
                      orderStore.update(order.id, { stage });
                      toast.add({
                        title: `${order.id} is now ${ORDER_STAGES[stage]!.toLowerCase()}`,
                        type: "success",
                      });
                    }}
                  >
                    {STAGE_ACTIONS[order.stage]}
                  </Button>
                  <Button variant="soft-destructive" onClick={() => onCancellingChange(true)}>
                    Cancel order
                  </Button>
                </SheetFooter>
              )}
            </>
          )}
        </SheetContent>
      </Sheet>

      <ConfirmDialog
        open={cancelling && order !== null}
        onOpenChange={onCancellingChange}
        title={`Cancel ${order?.id}?`}
        description="The customer is told and nothing is shipped."
        confirmLabel="Cancel order"
        cancelLabel="Keep order"
        tone="destructive"
        onConfirm={() => {
          if (!order) return;
          orderStore.update(order.id, { cancelled: true });
          toast.add({ title: `${order.id} cancelled`, type: "success" });
          onCancellingChange(false);
        }}
      />
    </>
  );
}
