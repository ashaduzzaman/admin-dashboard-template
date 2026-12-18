"use client";

import { createContext, type ReactNode, useContext, useMemo, useState } from "react";
import { demoNotifications } from "@/data/notifications";
import type { AppNotification } from "@/lib/notifications";

interface NotificationsState {
  items: AppNotification[];
  unreadCount: number;
  markRead: (id: string) => void;
  markAllRead: () => void;
  dismiss: (id: string) => void;
  clearAll: () => void;
}

const NotificationsContext = createContext<NotificationsState | null>(null);

// Kept in memory: reloading the page brings the demo notifications back. With a
// real API, load them here and keep the same shape.
export function NotificationsProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState(demoNotifications);

  const value = useMemo<NotificationsState>(
    () => ({
      items,
      unreadCount: items.filter((item) => !item.read).length,
      markRead: (id) =>
        setItems((current) =>
          current.map((item) => (item.id === id ? { ...item, read: true } : item)),
        ),
      markAllRead: () => setItems((current) => current.map((item) => ({ ...item, read: true }))),
      dismiss: (id) => setItems((current) => current.filter((item) => item.id !== id)),
      clearAll: () => setItems([]),
    }),
    [items],
  );

  return <NotificationsContext value={value}>{children}</NotificationsContext>;
}

export function useNotifications() {
  const context = useContext(NotificationsContext);
  if (!context) throw new Error("useNotifications needs a NotificationsProvider");
  return context;
}
