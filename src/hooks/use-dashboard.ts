"use client";

import { useMemo } from "react";
import { certificateStore } from "@/data/certificates";
import { submissionStore, templateStore } from "@/data/checklists";
import { buildDashboard } from "@/data/dashboard";
import { documentStore } from "@/data/documents";
import { orderStore } from "@/data/orders";
import { productStore } from "@/data/products";
import { roleStore } from "@/data/roles";
import { ticketStore } from "@/data/tickets";
import { userStore } from "@/data/users";
import { useStore } from "./use-store";

/** The dashboard's figures, following every change made in the demo. */
export function useDashboard() {
  const orders = useStore(orderStore);
  const products = useStore(productStore);
  const users = useStore(userStore);
  const roles = useStore(roleStore);
  const tickets = useStore(ticketStore);
  const certificates = useStore(certificateStore);
  const documents = useStore(documentStore);
  const submissions = useStore(submissionStore);
  const templates = useStore(templateStore);

  return useMemo(
    () =>
      buildDashboard({
        orders,
        products,
        users,
        roles,
        tickets,
        certificates,
        documents,
        submissions,
        templates,
      }),
    [orders, products, users, roles, tickets, certificates, documents, submissions, templates],
  );
}
