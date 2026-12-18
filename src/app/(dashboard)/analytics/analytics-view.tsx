"use client";

import {
  BanknoteIcon,
  ClockIcon,
  InboxIcon,
  PackageIcon,
  ReceiptIcon,
  ShoppingCartIcon,
  TriangleAlertIcon,
  TruckIcon,
} from "lucide-react";
import { ChartCard } from "@/components/charts/chart-card";
import { RankingChart } from "@/components/charts/ranking-chart";
import { TrendChart } from "@/components/charts/trend-chart";
import { useChartPeriod } from "@/components/charts/use-chart-period";
import { StatCard } from "@/components/dashboard/stat-card";
import { PageHeader } from "@/components/data/page-header";
import {
  headlineStats as stats,
  ordersByStatus,
  salesByCategory,
  salesByDay,
  ticketsByDay,
} from "@/data/analytics";
import { DEMO_TODAY } from "@/data/demo";
import { formatCompactCurrency, formatCurrency, formatDate, formatShortDate } from "@/lib/format";
import { filterByRange, type Range, sumByWeek } from "@/lib/period";

const rangeText = ({ from, to }: Range) =>
  `${from ? formatDate(from) : "the start"} to ${to ? formatDate(to) : "today"}`;

// Daily points turn into a comb over long periods, so those are summed by week.
const WEEKLY_AFTER = 45;

/** The dates a chart really draws: weekly bars leave out a short first week. */
const shown = (points: { date: string }[], range: Range) => ({
  from: points[0]?.date ?? range.from,
  to: range.to,
});

const sum = <T,>(rows: T[], pick: (row: T) => number) =>
  rows.reduce((total, row) => total + pick(row), 0);

function OrdersByChannel() {
  const filter = useChartPeriod("30d", DEMO_TODAY);
  const days = filterByRange(salesByDay, filter.range);
  const weekly = days.length > WEEKLY_AFTER;
  const points = weekly ? sumByWeek(days, ["website", "store"]) : days;

  return (
    <ChartCard
      title="Orders by channel"
      caption={`${sum(points, (p) => p.website + p.store)} orders${weekly ? ", by week" : ""}, ${rangeText(shown(points, filter.range))}`}
      filter={filter}
      table={{
        columns: [weekly ? "Week from" : "Date", "Website", "Store"],
        rows: points.map((p) => [formatShortDate(p.date), p.website, p.store]),
      }}
    >
      <TrendChart
        data={points}
        config={{
          website: { label: "Website", color: "var(--chart-1)" },
          store: { label: "Store", color: "var(--chart-2)" },
        }}
      />
    </ChartCard>
  );
}

function Revenue() {
  const filter = useChartPeriod("90d", DEMO_TODAY);
  const days = filterByRange(salesByDay, filter.range);
  const weekly = days.length > WEEKLY_AFTER;
  const points = weekly ? sumByWeek(days, ["revenue"]) : days;

  return (
    <ChartCard
      title="Revenue"
      caption={`${formatCurrency(sum(points, (p) => p.revenue))}${weekly ? ", by week" : ""}, ${rangeText(shown(points, filter.range))}`}
      filter={filter}
      table={{
        columns: [weekly ? "Week from" : "Date", "Revenue"],
        rows: points.map((p) => [formatShortDate(p.date), formatCurrency(p.revenue)]),
      }}
    >
      <TrendChart
        type="line"
        compact
        data={points}
        config={{ revenue: { label: "Revenue", color: "var(--chart-1)" } }}
      />
    </ChartCard>
  );
}

function Tickets() {
  const filter = useChartPeriod("30d", DEMO_TODAY);
  const days = filterByRange(ticketsByDay, filter.range);
  // Daily columns get too thin to read after a few weeks.
  const weekly = days.length > 14;
  const points = weekly ? sumByWeek(days, ["opened", "resolved"]) : days;

  return (
    <ChartCard
      title="Support tickets"
      caption={`Opened and resolved${weekly ? " per week" : ""}, ${rangeText(shown(points, filter.range))}`}
      filter={filter}
      table={{
        columns: [weekly ? "Week from" : "Date", "Opened", "Resolved"],
        rows: points.map((p) => [formatShortDate(p.date), p.opened, p.resolved]),
      }}
    >
      <TrendChart
        type="bar"
        data={points}
        config={{
          opened: { label: "Opened", color: "var(--chart-1)" },
          resolved: { label: "Resolved", color: "var(--chart-2)" },
        }}
      />
    </ChartCard>
  );
}

export function AnalyticsView() {
  return (
    <>
      <PageHeader title="Analytics" description="Sales and support at a glance" />

      <section aria-label="Right now" className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        <StatCard
          label="Open orders"
          value={stats.openOrders}
          icon={ShoppingCartIcon}
          tone="primary"
        />
        <StatCard
          label="Overdue payments"
          value={stats.overduePayments}
          icon={TriangleAlertIcon}
          tone="destructive"
        />
        <StatCard
          label="Waiting tickets"
          value={stats.waitingTickets}
          icon={InboxIcon}
          tone="warning"
        />
        <StatCard label="Low stock" value={stats.lowStock} icon={PackageIcon} tone="warning" />
        <StatCard
          label="Revenue"
          value={formatCompactCurrency(stats.revenue)}
          icon={BanknoteIcon}
          change={{ percent: stats.revenueChange, good: stats.revenueChange >= 0 }}
          note="This month"
        />
        <StatCard
          label="Orders"
          value={stats.orders}
          icon={ReceiptIcon}
          change={{ percent: stats.ordersChange, good: stats.ordersChange >= 0 }}
          note="This month"
        />
        <StatCard
          label="Average order"
          value={formatCurrency(stats.averageOrder)}
          icon={ClockIcon}
          change={{ percent: stats.averageChange, good: stats.averageChange >= 0 }}
          note="This month"
        />
        <StatCard
          label="On-time delivery"
          value={stats.onTime}
          suffix="%"
          icon={TruckIcon}
          tone="success"
          note="This month"
        />
      </section>

      <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-2">
        <OrdersByChannel />
        <Revenue />
        <Tickets />
        <ChartCard
          title="Sales by category"
          caption="This month"
          table={{
            columns: ["Category", "Sales"],
            rows: salesByCategory.map((row) => [row.name, formatCurrency(row.value)]),
          }}
        >
          <RankingChart data={salesByCategory} valueLabel="Sales" format={formatCompactCurrency} />
        </ChartCard>
        <ChartCard
          title="Orders by status"
          caption="This month"
          table={{
            columns: ["Status", "Orders"],
            rows: ordersByStatus.map((row) => [row.name, row.value]),
          }}
        >
          <RankingChart data={ordersByStatus} valueLabel="Orders" />
        </ChartCard>
      </div>
    </>
  );
}
