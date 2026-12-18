import { createStore } from "@/lib/store";
import { daysAgo } from "./demo";

export const CATEGORIES = ["Hardware", "Software", "Services", "Supplies", "Training"] as const;
export type Category = (typeof CATEGORIES)[number];

export interface Product {
  id: string;
  name: string;
  sku: string;
  category: Category;
  price: number;
  stock: number;
  description: string;
  tags: string[];
  updated: string;
}

type Row = [name: string, category: Category, price: number, stock: number, tags: string[]];

const ROWS: Row[] = [
  ["Wireless keyboard", "Hardware", 49, 62, ["office", "bluetooth"]],
  ["4K monitor", "Hardware", 329, 8, ["office"]],
  ["USB-C dock", "Hardware", 119, 24, ["office"]],
  ["Noise-cancelling headset", "Hardware", 159, 5, ["audio"]],
  ["Barcode scanner", "Hardware", 89, 14, ["warehouse"]],
  ["Label printer", "Hardware", 199, 3, ["warehouse"]],
  ["Team licence", "Software", 96, 500, ["yearly"]],
  ["Security add-on", "Software", 48, 500, ["yearly"]],
  ["Onboarding package", "Services", 450, 12, ["remote"]],
  ["Priority support", "Services", 250, 40, ["yearly"]],
  ["Thermal labels", "Supplies", 18, 7, ["consumable"]],
  ["Packing tape", "Supplies", 6, 120, ["consumable"]],
  ["Shipping boxes", "Supplies", 22, 9, ["consumable"]],
  ["Toner cartridge", "Supplies", 74, 4, ["consumable"]],
  ["Admin workshop", "Training", 320, 16, ["remote"]],
  ["Safety course", "Training", 180, 30, ["on-site"]],
];

export const productStore = createStore<Product>(
  ROWS.map(([name, category, price, stock, tags], index) => ({
    id: `p-${index + 1}`,
    name,
    sku: `${category.slice(0, 3).toUpperCase()}-${String(1001 + index)}`,
    category,
    price,
    stock,
    tags,
    description: `${name} from the ${category.toLowerCase()} range. Replace this text with your own product copy.`,
    updated: daysAgo((index * 5) % 40),
  })),
);
