import { createStore } from "@/lib/store";
import { daysAgo } from "./demo";

export interface ApiKey {
  id: string;
  name: string;
  /** Only the end of a key is kept, to tell keys apart. */
  ending: string;
  created: string;
  lastUsed: string;
}

export const apiKeyStore = createStore<ApiKey>([
  { id: "k-1", name: "Website", ending: "4f9a", created: daysAgo(120), lastUsed: daysAgo(0) },
  { id: "k-2", name: "Reporting job", ending: "b21c", created: daysAgo(64), lastUsed: daysAgo(1) },
  { id: "k-3", name: "Old integration", ending: "07de", created: daysAgo(400), lastUsed: "" },
]);
