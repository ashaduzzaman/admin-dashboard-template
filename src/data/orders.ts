import type { OrderLine } from "@/lib/commerce";
import { createStore } from "@/lib/store";
import { daysAgo } from "./demo";

export interface Order {
  id: string;
  customer: string;
  email: string;
  address: string;
  date: string;
  stage: number;
  cancelled?: boolean;
  lines: OrderLine[];
}

const LINES: OrderLine[][] = [
  [
    { name: "4K monitor", quantity: 2, price: 329 },
    { name: "USB-C dock", quantity: 2, price: 119 },
  ],
  [{ name: "Team licence", quantity: 12, price: 96 }],
  [
    { name: "Wireless keyboard", quantity: 5, price: 49 },
    { name: "Noise-cancelling headset", quantity: 3, price: 159 },
  ],
  [
    { name: "Thermal labels", quantity: 10, price: 18 },
    { name: "Label printer", quantity: 1, price: 199 },
  ],
  [{ name: "Onboarding package", quantity: 1, price: 450 }],
];

type Row = [customer: string, daysOld: number, stage: number, cancelled?: boolean];

// Newest first. Four unpaid orders are old enough to be overdue.
const ROWS: Row[] = [
  ["Northwind Traders", 0, 1],
  ["Globex", 9, 0],
  ["Initech", 2, 2],
  ["Umbrella Studio", 2, 0],
  ["Soylent Foods", 3, 3],
  ["Stark Supplies", 4, 4],
  ["Wayne Logistics", 5, 1],
  ["Hooli", 6, 4],
  ["Vehement Capital", 8, 4, true],
  ["Massive Dynamic", 10, 0],
  ["Cyberdyne Works", 11, 3],
  ["Wonka Industries", 12, 0],
  ["Acme Retail", 13, 4],
  ["Tyrell Labs", 15, 2],
  ["Gringotts Ltd", 17, 0],
  ["Pied Piper", 20, 4],
  ["Oscorp", 24, 4],
  ["Duff Beverages", 28, 4],
];

const slug = (name: string) => name.toLowerCase().replace(/[^a-z]+/g, "");

export const orderStore = createStore<Order>(
  ROWS.map(([customer, daysOld, stage, cancelled], index) => ({
    id: `ORD-${1042 - index}`,
    customer,
    email: `orders@${slug(customer)}.example`,
    address: `${12 + index * 3} Market Street, Springfield`,
    date: daysAgo(daysOld),
    stage,
    cancelled,
    lines: LINES[index % LINES.length]!,
  })),
);
