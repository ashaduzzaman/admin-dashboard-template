"use client";

import { Area, AreaChart, ResponsiveContainer, Tooltip } from "recharts";
import { formatShortDate } from "@/lib/format";

export interface SparklinePoint {
  date: string;
  value: number;
}

interface SparklineProps {
  data: SparklinePoint[];
  color?: string;
  height?: number;
}

/** A trend line with no axes or grid; hovering shows the day and its value. */
export function Sparkline({ data, color = "var(--primary)", height = 32 }: SparklineProps) {
  if (data.length < 2) return null;

  return (
    <div className="w-full" style={{ height }}>
      <ResponsiveContainer width="100%" height="100%" initialDimension={{ width: 96, height }}>
        <AreaChart data={data} margin={{ top: 3, right: 2, bottom: 3, left: 2 }}>
          <Area
            type="monotone"
            dataKey="value"
            stroke={color}
            strokeWidth={2}
            fill={color}
            fillOpacity={0.1}
            dot={false}
            activeDot={{ r: 3, fill: color, stroke: "var(--card)", strokeWidth: 2 }}
          />
          <Tooltip
            contentStyle={{
              background: "var(--popover)",
              border: "1px solid var(--border)",
              borderRadius: 8,
              fontSize: 12,
              padding: "4px 8px",
            }}
            labelFormatter={(_label, payload) => {
              const date = payload[0]?.payload?.date;
              return date ? formatShortDate(date) : "";
            }}
            itemStyle={{ color: "var(--foreground)" }}
            labelStyle={{ color: "var(--muted-foreground)" }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
