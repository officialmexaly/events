"use client";

import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

export type TrendPoint = {
  label: string;
  value: number;
};

export function RevenueTrendChart({
  data,
  color = "#15157d",
  height = 260,
  valueFormatter,
}: {
  data: TrendPoint[];
  color?: string;
  height?: number;
  valueFormatter?: (value: number) => string;
}) {
  return (
    <div style={{ height }} className="w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="revenue-trend-fill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={color} stopOpacity={0.18} />
              <stop offset="100%" stopColor={color} stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid vertical={false} stroke="#e2e8f0" strokeDasharray="4 4" />
          <XAxis
            dataKey="label"
            tickLine={false}
            axisLine={false}
            tick={{ fontSize: 12, fill: "#777683" }}
          />
          <YAxis
            tickLine={false}
            axisLine={false}
            width={48}
            tick={{ fontSize: 12, fill: "#777683" }}
            tickFormatter={(value) => (valueFormatter ? valueFormatter(value) : String(value))}
          />
          <Tooltip
            formatter={(value) =>
              valueFormatter && typeof value === "number" ? valueFormatter(value) : value
            }
            contentStyle={{
              borderRadius: 8,
              borderColor: "#e2e8f0",
              fontSize: 13,
              fontFamily: "Plus Jakarta Sans, sans-serif",
            }}
          />
          <Area
            type="monotone"
            dataKey="value"
            stroke={color}
            strokeWidth={3}
            fill="url(#revenue-trend-fill)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
