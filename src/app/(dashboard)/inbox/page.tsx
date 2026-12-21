import type { Metadata } from "next";
import { Suspense } from "react";
import { InboxView } from "./inbox-view";

export const metadata: Metadata = { title: "Inbox" };

export default function InboxPage() {
  // The open ticket comes from the address, which is only known in the browser.
  return (
    <Suspense>
      <InboxView />
    </Suspense>
  );
}
