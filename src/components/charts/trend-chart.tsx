"use client";

import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  XAxis,
  YAxis,
} from "recharts";
import {
  type ChartConfig,
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { formatShortDate } from "@/lib/format";

interface TrendChartProps {
  /** One row per date, one number per series. */
  data: { date: string }[];
  /** Series in drawing order: key in the row, label and colour. */
  config: ChartConfig;
  type?: "area" | "line" | "bar";
  /** Shortens axis numbers, e.g. 12000 to 12K. */
  compact?: boolean;
}

const compactNumber = new Intl.NumberFormat("en-US", { notation: "compact" });

/** Values over time. A legend appears as soon as there is a second series. */
export function TrendChart({ data, config, type = "area", compact }: TrendChartProps) {
  const keys = Object.keys(config);
  const Chart = type === "bar" ? BarChart : type === "line" ? LineChart : AreaChart;

  return (
    <ChartContainer config={config} className="aspect-auto h-56 w-full">
      <Chart data={data} margin={{ top: 4, right: 8, bottom: 0, left: 0 }} barGap={2}>
        <CartesianGrid vertical={false} />
        <XAxis
          dataKey="date"
          tickFormatter={formatShortDate}
          minTickGap={24}
          tickLine={false}
          axisLine={false}
        />
        <YAxis
          width={40}
          allowDecimals={false}
          tickLine={false}
          axisLine={false}
          tickFormatter={compact ? (value) => compactNumber.format(value) : undefined}
        />
        {/* Series keep the order given in `config`, not alphabetical order. */}
        <ChartTooltip
          itemSorter={() => 0}
          content={
            <ChartTooltipContent labelFormatter={(value) => formatShortDate(String(value))} />
          }
        />
        {keys.length > 1 && (
          <ChartLegend verticalAlign="top" itemSorter={null} content={<ChartLegendContent />} />
        )}
        {keys.map((key) => {
          const color = `var(--color-${key})`;
          if (type === "bar") {
            return (
              <Bar key={key} dataKey={key} fill={color} radius={[4, 4, 0, 0]} maxBarSize={24} />
            );
          }
          if (type === "line") {
            return (
              <Line
                key={key}
                dataKey={key}
                type="monotone"
                stroke={color}
                strokeWidth={2}
                dot={false}
                activeDot={{ r: 4, stroke: "var(--card)", strokeWidth: 2 }}
              />
            );
          }
          return (
            <Area
              key={key}
              dataKey={key}
              type="monotone"
              stroke={color}
              strokeWidth={2}
              fill={color}
              fillOpacity={0.1}
              activeDot={{ r: 4, stroke: "var(--card)", strokeWidth: 2 }}
            />
          );
        })}
      </Chart>
    </ChartContainer>
  );
}
