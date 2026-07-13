"use client";

import type { LucideIcon } from "lucide-react";
import { ArrowUpRight, ArrowDownRight, Minus } from "lucide-react";
import { Area, AreaChart, ResponsiveContainer } from "recharts";

import { cn } from "@/lib/utils";

export type StatTrend = "up" | "down" | "flat";

export function StatCard({
  label,
  value,
  icon: Icon,
  trend,
  trendLabel,
  caption,
  sparkline,
  sparklineColor = "#10B981",
  tone = "default",
  className,
}: {
  label: string;
  value: string;
  icon: LucideIcon;
  trend?: StatTrend;
  trendLabel?: string;
  caption?: string;
  sparkline?: number[];
  sparklineColor?: string;
  tone?: "default" | "brand";
  className?: string;
}) {
  const TrendIcon = trend === "up" ? ArrowUpRight : trend === "down" ? ArrowDownRight : Minus;
  const trendColor =
    tone === "brand"
      ? "text-secondary-fixed"
      : trend === "up"
        ? "text-status-active"
        : trend === "down"
          ? "text-status-cancelled"
          : "text-on-surface-variant";

  const isBrand = tone === "brand";

  return (
    <div
      className={cn(
        "flex min-w-0 flex-col justify-between rounded-xl border p-5 shadow-level-1 backdrop-blur-md backdrop-saturate-150 transition-colors",
        isBrand
          ? "border-primary-container bg-primary text-on-primary"
          : "border-slate-border/60 bg-surface-container-lowest/80 hover:border-primary/30",
        className
      )}
    >
      <div className="mb-4 flex items-start justify-between">
        <span
          className={cn(
            "font-label-caps text-label-caps",
            isBrand ? "text-on-primary-container" : "text-on-surface-variant"
          )}
        >
          {label}
        </span>
        <Icon
          size={20}
          className={isBrand ? "text-secondary-fixed" : "text-primary"}
        />
      </div>
      <div>
        <div className="break-words font-display-kpi text-display-kpi">{value}</div>
        {(trend || trendLabel) && (
          <div className={cn("mt-2 flex items-center gap-1 font-table-header text-table-header", trendColor)}>
            {trend ? <TrendIcon size={16} /> : null}
            {trendLabel ? (
              <span className={cn(!isBrand && "font-normal text-outline", "font-body-sm text-body-sm")}>
                {trendLabel}
              </span>
            ) : null}
          </div>
        )}
      </div>
      {sparkline && sparkline.length > 1 && (
        <div className="mt-4 h-8 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={sparkline.map((v, i) => ({ i, v }))}>
              <defs>
                <linearGradient id={`spark-${label}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={sparklineColor} stopOpacity={0.25} />
                  <stop offset="100%" stopColor={sparklineColor} stopOpacity={0} />
                </linearGradient>
              </defs>
              <Area
                type="monotone"
                dataKey="v"
                stroke={sparklineColor}
                strokeWidth={2}
                fill={`url(#spark-${label})`}
                isAnimationActive={false}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
}
