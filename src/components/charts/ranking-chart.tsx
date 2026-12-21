"use client";

import { Bar, BarChart, Cell, LabelList, XAxis, YAxis } from "recharts";
import {
  type ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { formatNumber } from "@/lib/format";

interface RankingChartProps {
  /** `color` is for rows that mean something (a status); otherwise all match. */
  data: { name: string; value: number; color?: string }[];
  /** What the bar length counts, shown in the tooltip. */
  valueLabel: string;
  format?: (value: number) => string;
}

/** Named amounts side by side. The name and number are written, so colour is extra. */
export function RankingChart({ data, valueLabel, format = formatNumber }: RankingChartProps) {
  const config: ChartConfig = { value: { label: valueLabel, color: "var(--chart-1)" } };

  return (
    <ChartContainer config={config} className="aspect-auto h-56 w-full">
      <BarChart data={data} layout="vertical" margin={{ top: 0, right: 52, bottom: 0, left: 0 }}>
        <XAxis type="number" dataKey="value" hide />
        <YAxis type="category" dataKey="name" width={124} tickLine={false} axisLine={false} />
        <ChartTooltip content={<ChartTooltipContent hideLabel nameKey="value" />} />
        <Bar dataKey="value" fill="var(--color-value)" radius={[0, 4, 4, 0]} barSize={18}>
          {data.map((row) => (
            <Cell key={row.name} fill={row.color ?? "var(--color-value)"} />
          ))}
          <LabelList
            dataKey="value"
            position="right"
            // Set directly: a label otherwise takes the colour of its bar.
            fill="var(--foreground)"
            fontSize={12}
            formatter={(value) => format(Number(value))}
          />
        </Bar>
      </BarChart>
    </ChartContainer>
  );
}
