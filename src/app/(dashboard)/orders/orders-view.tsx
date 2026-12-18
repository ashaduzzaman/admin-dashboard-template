"use client";

import { BanIcon, EyeIcon, PlusIcon, PrinterIcon } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { type Column, DataTable } from "@/components/data/data-table";
import { PageHeader } from "@/components/data/page-header";
import { PaginationBar } from "@/components/data/pagination-bar";
import { RowActions } from "@/components/data/row-actions";
import { SearchField } from "@/components/data/search-field";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { DEMO_TODAY } from "@/data/demo";
import { type Order, orderStore } from "@/data/orders";
import { useStore } from "@/hooks/use-store";
import { isOverdue, orderStatus, orderTotal } from "@/lib/commerce";
import { formatCurrency, formatDate } from "@/lib/format";
import { nextSort, paginate, sortRows, type SortState } from "@/lib/table";
import { OrderPanel } from "./order-panel";

const PAGE_SIZE = 8;

const TABS = [
  { value: "all", label: "All" },
  { value: "unpaid", label: "Awaiting payment" },
  { value: "open", label: "In progress" },
  { value: "delivered", label: "Delivered" },
  { value: "cancelled", label: "Cancelled" },
];

export function OrdersView() {
  const orders = useStore(orderStore);
  const router = useRouter();
  const [tab, setTab] = useState("all");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState<SortState | null>({ key: "date", order: "desc" });
  const [page, setPage] = useState(1);
  const [openId, setOpenId] = useState<string | null>(null);
  const [cancelling, setCancelling] = useState(false);

  const inTab = (order: Order, value: string) =>
    value === "all" || orderStatus(order).key === value;
  const query = search.trim().toLowerCase();
  const found = orders
    .filter((order) => inTab(order, tab))
    .filter((order) => !query || `${order.id} ${order.customer}`.toLowerCase().includes(query))
    .map((order) => ({ ...order, total: orderTotal(order.lines) }));
  const current = paginate(sortRows(found, sort), page, PAGE_SIZE);
  const open = orders.find((order) => order.id === openId) ?? null;

  function show(id: string, cancel = false) {
    setOpenId(id);
    setCancelling(cancel);
  }

  const columns: Column<Order & { total: number }>[] = [
    {
      key: "id",
      header: "Order",
      sortable: true,
      mobileTitle: true,
      cell: (order) => <span className="font-semibold">{order.id}</span>,
    },
    { key: "customer", header: "Customer", sortable: true },
    { key: "date", header: "Placed", sortable: true, cell: (order) => formatDate(order.date) },
    {
      key: "total",
      header: "Total",
      sortable: true,
      cell: (order) => <span className="tabular-nums">{formatCurrency(order.total)}</span>,
    },
    {
      key: "stage",
      header: "Status",
      sortable: true,
      cell: (order) => {
        const status = orderStatus(order);
        return (
          <span className="inline-flex flex-wrap justify-end gap-1">
            <Badge variant={status.variant}>{status.label}</Badge>
            {isOverdue(order, DEMO_TODAY) && <Badge variant="destructive">Overdue</Badge>}
          </span>
        );
      },
    },
    {
      key: "actions",
      header: "",
      cell: (order) => (
        <RowActions
          label={`Actions for ${order.id}`}
          actions={[
            { label: "View", icon: EyeIcon, onSelect: () => show(order.id) },
            {
              label: "Print",
              icon: PrinterIcon,
              onSelect: () => router.push(`/orders/${order.id}/print`),
            },
            {
              label: "Cancel order",
              icon: BanIcon,
              destructive: true,
              disabled: order.cancelled || order.stage >= 4,
              onSelect: () => show(order.id, true),
            },
          ]}
        />
      ),
    },
  ];

  return (
    <>
      <PageHeader
        title="Orders"
        description="From placed to delivered"
        actions={
          <Button nativeButton={false} render={<Link href="/orders/new" />}>
            <PlusIcon data-icon="inline-start" />
            New order
          </Button>
        }
      />

      <Tabs
        value={tab}
        onValueChange={(value) => {
          setTab(String(value));
          setPage(1);
        }}
      >
        {/* Scrolls sideways on a phone instead of wrapping. */}
        <div className="overflow-x-auto">
          <TabsList>
            {TABS.map((entry) => (
              <TabsTrigger key={entry.value} value={entry.value}>
                {entry.label}
                <Badge variant="count">
                  {orders.filter((order) => inTab(order, entry.value)).length}
                </Badge>
              </TabsTrigger>
            ))}
          </TabsList>
        </div>
      </Tabs>

      <SearchField
        value={search}
        onChange={(value) => {
          setSearch(value);
          setPage(1);
        }}
        placeholder="Search order or customer"
      />

      <DataTable
        caption="Orders"
        columns={columns}
        rows={current.rows}
        getRowId={(order) => order.id}
        sort={sort}
        onSort={(key) => setSort((previous) => nextSort(previous, key))}
        onRowClick={(order) => show(order.id)}
        emptyTitle="No orders here"
        emptyDescription="Try another tab or search."
      />
      <PaginationBar
        page={current.page}
        pageSize={PAGE_SIZE}
        total={found.length}
        onPageChange={setPage}
      />

      <OrderPanel
        order={open}
        cancelling={cancelling}
        onCancellingChange={setCancelling}
        onClose={() => setOpenId(null)}
      />
    </>
  );
}
