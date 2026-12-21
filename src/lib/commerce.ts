// Rules for the demo shop: stock levels, order stages and totals.

export const LOW_STOCK = 10;

export function stockStatus(stock: number) {
  if (stock === 0) return { label: "Out of stock", variant: "destructive" } as const;
  if (stock < LOW_STOCK) return { label: "Low stock", variant: "warning" } as const;
  return { label: "In stock", variant: "success" } as const;
}

export const ORDER_STAGES = ["Placed", "Paid", "Packed", "Shipped", "Delivered"] as const;

/** The verb on the button that moves an order on from each stage. */
export const STAGE_ACTIONS = [
  "Mark as paid",
  "Mark as packed",
  "Mark as shipped",
  "Mark as delivered",
] as const;

/** Unpaid orders older than this many days count as overdue. */
export const PAYMENT_DAYS = 7;

export interface OrderLine {
  name: string;
  quantity: number;
  price: number;
}

export interface OrderState {
  /** Index into ORDER_STAGES of the last stage reached. */
  stage: number;
  cancelled?: boolean;
}

export function orderTotal(lines: OrderLine[]) {
  // In cents, so that 0.1 + 0.2 stays 0.3.
  const cents = lines.reduce((sum, line) => sum + Math.round(line.price * 100) * line.quantity, 0);
  return cents / 100;
}

export function orderStatus({ stage, cancelled }: OrderState) {
  if (cancelled) return { key: "cancelled", label: "Cancelled", variant: "destructive" } as const;
  if (stage === 0) return { key: "unpaid", label: "Awaiting payment", variant: "warning" } as const;
  if (stage < ORDER_STAGES.length - 1) {
    return { key: "open", label: ORDER_STAGES[stage]!, variant: "info" } as const;
  }
  return { key: "delivered", label: "Delivered", variant: "success" } as const;
}

export function isOverdue(order: OrderState & { date: string }, today: string) {
  if (order.cancelled || order.stage > 0) return false;
  const days = (Date.parse(today) - Date.parse(order.date)) / 86_400_000;
  return days > PAYMENT_DAYS;
}
