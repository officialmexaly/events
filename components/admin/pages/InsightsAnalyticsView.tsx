"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Download, Eye, Filter, TrendingDown, TrendingUp, Users, Wallet } from "lucide-react";
import { Bar, BarChart, CartesianGrid, Cell, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

import { AdminRecord, useAdminData } from "@/components/AdminProvider";
import { formatNaira } from "@/data/events";
import { Button } from "@/components/ui/Button";
import { StatCard } from "@/components/admin/shared/StatCard";
import { StatusPill } from "@/components/admin/shared/StatusPill";
import { DataTable, type ColumnDef } from "@/components/admin/shared/DataTable";
import { ListPageHeader } from "@/components/admin/shared/ListPageHeader";

const PIE_COLORS = ["#15157d", "#006a62", "#F59E0B", "#777683"];
type TimeRange = "7d" | "30d" | "ytd";

export function InsightsAnalyticsView() {
  const router = useRouter();
  const { records } = useAdminData();
  const [range, setRange] = useState<TimeRange>("30d");

  const events = records.events;
  const attendees = records.attendees;

  const totalRegistrations = attendees.length;
  const checkedIn = attendees.filter((a) => a.checkInStatus === "checked-in").length;
  const checkInRate = totalRegistrations ? Math.round((checkedIn / totalRegistrations) * 100) : 0;
  const avgTicketValue = events.length
    ? Math.round(events.reduce((sum, e) => sum + (e.ticketPrice ?? 0), 0) / events.length)
    : 0;
  const dropOffRate = 100 - checkInRate;

  const attendanceByCategory = useMemo(() => {
    const map = new Map<string, number>();
    events.forEach((event) => {
      const key = (event.category as string) ?? "Other";
      map.set(key, (map.get(key) ?? 0) + (event.attendeeCount ?? 0));
    });
    return [...map.entries()].map(([category, attendees]) => ({ category, attendees }));
  }, [events]);

  const audienceByOrganization = useMemo(() => {
    const map = new Map<string, number>();
    attendees.forEach((attendee) => {
      const key = (attendee.company as string) ?? "Unlisted";
      map.set(key, (map.get(key) ?? 0) + 1);
    });
    return [...map.entries()].map(([name, value]) => ({ name, value }));
  }, [attendees]);

  const topEvents = useMemo(
    () => [...events].sort((a, b) => (b.revenue ?? 0) - (a.revenue ?? 0)).slice(0, 6),
    [events]
  );

  const columns = useMemo<ColumnDef<AdminRecord, any>[]>(
    () => [
      {
        accessorKey: "name",
        header: "Event name",
        cell: ({ row }) => row.original.name,
        meta: { cellClassName: "font-table-header text-table-header text-on-background" },
      },
      {
        accessorKey: "startDate",
        header: "Date",
        cell: ({ row }) => row.original.startDate,
        meta: {
          headClassName: "hidden md:table-cell",
          cellClassName: "hidden font-body-sm text-body-sm text-on-surface-variant md:table-cell",
        },
      },
      {
        accessorKey: "attendeeCount",
        header: "Registrations",
        cell: ({ row }) => row.original.attendeeCount,
        meta: {
          headClassName: "text-right",
          cellClassName: "text-right font-body-sm text-body-sm text-on-background",
        },
      },
      {
        accessorKey: "revenue",
        header: "Revenue",
        cell: ({ row }) => formatNaira(row.original.revenue ?? 0),
        meta: {
          headClassName: "text-right",
          cellClassName: "text-right font-table-header text-table-header text-on-background",
        },
      },
      {
        accessorKey: "status",
        header: "Status",
        cell: ({ row }) => <StatusPill status={row.original.status} />,
      },
      {
        id: "actions",
        header: "Actions",
        cell: ({ row }) => (
          <button
            type="button"
            onClick={() => router.push(`/admin/events/${row.original.id}`)}
            className="rounded p-1.5 text-on-surface-variant hover:bg-slate-surface hover:text-primary"
            aria-label={`View ${row.original.name}`}
          >
            <Eye size={15} />
          </button>
        ),
        meta: { headClassName: "w-16 text-right" },
      },
    ],
    [router]
  );

  return (
    <div className="flex flex-col gap-8">
      <ListPageHeader
        title="Analytics & Insights"
        description="Understand engagement, audience composition, and top performers."
        action={
          <div className="flex items-center gap-1 rounded-md border border-slate-border p-0.5">
            {(["7d", "30d", "ytd"] as TimeRange[]).map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => setRange(option)}
                className={`rounded px-3 py-1.5 font-table-header text-table-header transition-colors ${
                  range === option ? "bg-primary text-on-primary" : "text-on-surface-variant hover:bg-slate-surface"
                }`}
              >
                {option.toUpperCase()}
              </button>
            ))}
          </div>
        }
      />

      <div className="grid grid-cols-12 gap-gutter">
        <StatCard
          className="col-span-12 md:col-span-6 lg:col-span-3"
          label="TOTAL REGISTRATIONS"
          icon={Users}
          value={totalRegistrations.toLocaleString()}
          trend="up"
          trendLabel="vs previous period"
        />
        <StatCard
          className="col-span-12 md:col-span-6 lg:col-span-3"
          label="CHECK-IN RATE"
          icon={TrendingUp}
          value={`${checkInRate}%`}
          trend="up"
          trendLabel="vs previous period"
        />
        <StatCard
          className="col-span-12 md:col-span-6 lg:col-span-3"
          label="AVG TICKET VALUE"
          icon={Wallet}
          value={formatNaira(avgTicketValue)}
          trend="flat"
          trendLabel="vs previous period"
        />
        <StatCard
          className="col-span-12 md:col-span-6 lg:col-span-3"
          label="DROP-OFF RATE"
          icon={TrendingDown}
          value={`${dropOffRate}%`}
          trend={dropOffRate > 50 ? "down" : "flat"}
          trendLabel="not yet checked in"
        />

        <div className="col-span-12 rounded-xl border border-slate-border/60 bg-surface-container-lowest/80 shadow-level-1 backdrop-blur-md backdrop-saturate-150 lg:col-span-8">
          <div className="border-b border-slate-border p-5">
            <h3 className="font-headline-md text-headline-md text-on-background">Attendance by Category</h3>
          </div>
          <div className="h-72 p-5">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={attendanceByCategory}>
                <CartesianGrid vertical={false} stroke="#e2e8f0" strokeDasharray="4 4" />
                <XAxis dataKey="category" tick={{ fontSize: 12, fill: "#777683" }} tickLine={false} axisLine={false} />
                <YAxis tick={{ fontSize: 12, fill: "#777683" }} tickLine={false} axisLine={false} width={32} />
                <Tooltip contentStyle={{ borderRadius: 8, borderColor: "#e2e8f0", fontSize: 13 }} />
                <Bar dataKey="attendees" fill="#15157d" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="col-span-12 rounded-xl border border-slate-border/60 bg-surface-container-lowest/80 p-5 shadow-level-1 backdrop-blur-md backdrop-saturate-150 lg:col-span-4">
          <h3 className="font-headline-md text-headline-md text-on-background">Audience by Organization</h3>
          <div className="h-40">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={audienceByOrganization}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={40}
                  outerRadius={60}
                  paddingAngle={2}
                >
                  {audienceByOrganization.map((entry, index) => (
                    <Cell key={entry.name} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ borderRadius: 8, borderColor: "#e2e8f0", fontSize: 13 }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-3 flex flex-col gap-2">
            {audienceByOrganization.map((entry, index) => (
              <div key={entry.name} className="flex items-center justify-between font-body-sm text-body-sm">
                <span className="flex items-center gap-2 text-on-background">
                  <span
                    className="size-2.5 rounded-full"
                    style={{ backgroundColor: PIE_COLORS[index % PIE_COLORS.length] }}
                  />
                  {entry.name}
                </span>
                <span className="text-on-surface-variant">{entry.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <DataTable
        data={topEvents}
        columns={columns}
        getRowId={(record) => record.id}
        toolbar={
          <div className="flex items-center justify-between border-b border-slate-border p-5">
            <h3 className="font-headline-md text-headline-md text-on-background">Top Performing Events</h3>
            <div className="flex items-center gap-2">
              <Button size="sm" variant="outline">
                <Filter size={14} /> Filter
              </Button>
              <Button size="sm" variant="outline">
                <Download size={14} /> Export
              </Button>
            </div>
          </div>
        }
      />
    </div>
  );
}
