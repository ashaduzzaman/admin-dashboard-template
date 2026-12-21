// Invented sales and support figures. A fixed formula, so every load looks the same.
// The headline numbers are worked out from the daily rows, so they always agree.
import { isOverdue, LOW_STOCK, orderStatus } from "@/lib/commerce";
import { daysAgo, DEMO_TODAY } from "./demo";
import { orderStore } from "./orders";
import { productStore } from "./products";
import { ticketState } from "@/lib/tickets";
import { ticketStore } from "./tickets";

const DAYS = 90;
const MONTH = 30;

/** A wavy, slightly rising line that never goes below zero. */
function wave(day: number, base: number, swing: number, pace: number) {
  const ripple = ((day * 37) % 5) - 2;
  return Math.max(0, Math.round(base + swing * Math.sin(day / pace) + ripple + day * 0.015));
}

const isWeekend = (date: string) => [0, 6].includes(new Date(`${date}T00:00:00Z`).getUTCDay());

export const salesByDay = Array.from({ length: DAYS }, (_, index) => {
  const date = daysAgo(DAYS - 1 - index);
  const quiet = isWeekend(date) ? 0.5 : 1;
  const website = Math.round(wave(index, 5, 1.5, 6) * quiet);
  const store = Math.round(wave(index + 4, 3, 1, 9) * quiet);
  const price = 180 + ((index * 13) % 30);
  return { date, website, store, revenue: (website + store) * price };
});

export const ticketsByDay = Array.from({ length: DAYS }, (_, index) => {
  const date = daysAgo(DAYS - 1 - index);
  const quiet = isWeekend(date) ? 0.3 : 1;
  return {
    date,
    opened: Math.round(wave(index + 2, 2.6, 1.2, 5) * quiet),
    resolved: Math.round(wave(index + 7, 2.6, 1.2, 7) * quiet),
  };
});

type Day = (typeof salesByDay)[number];

const total = <T>(rows: T[], pick: (row: T) => number) =>
  rows.reduce((sum, row) => sum + pick(row), 0);

const ordersIn = (rows: Day[]) => total(rows, (day) => day.website + day.store);
const revenueIn = (rows: Day[]) => total(rows, (day) => day.revenue);
const percentChange = (now: number, before: number) => Math.round((now / before - 1) * 100);

const thisMonth = salesByDay.slice(-MONTH);
const lastMonth = salesByDay.slice(-2 * MONTH, -MONTH);
const orders = ordersIn(thisMonth);
const revenue = revenueIn(thisMonth);

const CATEGORY_SHARES = [
  ["Hardware", 0.36],
  ["Software", 0.28],
  ["Services", 0.19],
  ["Supplies", 0.12],
  ["Training", 0.05],
] as const;

export const salesByCategory = CATEGORY_SHARES.map(([name, share]) => ({
  name,
  value: Math.round((revenue * share) / 50) * 50,
}));

// What is still open comes from the order list; the rest of the month is delivered.
const seedCount = (key: string) =>
  orderStore.initial().filter((order) => orderStatus(order).key === key).length;
const PROCESSING = seedCount("open");
const AWAITING_PAYMENT = seedCount("unpaid");
const CANCELLED = seedCount("cancelled");

export const ordersByStatus = [
  {
    name: "Delivered",
    value: orders - PROCESSING - AWAITING_PAYMENT - CANCELLED,
    color: "var(--success)",
  },
  { name: "Processing", value: PROCESSING, color: "var(--primary)" },
  { name: "Awaiting payment", value: AWAITING_PAYMENT, color: "var(--warning)" },
  { name: "Cancelled", value: CANCELLED, color: "var(--destructive)" },
];

export const headlineStats = {
  openOrders: PROCESSING + AWAITING_PAYMENT,
  overduePayments: orderStore.initial().filter((order) => isOverdue(order, DEMO_TODAY)).length,
  waitingTickets: ticketStore.initial().filter((ticket) => ticketState(ticket) === "waiting")
    .length,
  lowStock: productStore.initial().filter((product) => product.stock < LOW_STOCK).length,
  orders,
  ordersChange: percentChange(orders, ordersIn(lastMonth)),
  revenue,
  revenueChange: percentChange(revenue, revenueIn(lastMonth)),
  averageOrder: Math.round(revenue / orders),
  averageChange: percentChange(revenue / orders, revenueIn(lastMonth) / ordersIn(lastMonth)),
  tickets: total(ticketsByDay.slice(-MONTH), (day) => day.opened),
  onTime: 96,
};
