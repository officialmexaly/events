"use client";

import Link from "next/link";
import {
  AlertTriangle,
  CalendarCheck,
  Megaphone,
  Ticket,
  Users,
  Wallet,
} from "lucide-react";

import { useAdminData } from "@/components/AdminProvider";
import { formatNaira } from "@/data/events";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/Table";
import { StatCard } from "@/components/admin/shared/StatCard";
import { RevenueTrendChart } from "@/components/admin/shared/RevenueTrendChart";
import {
  DataTableShell,
  dataTableCellClass,
  dataTableHeaderRowClass,
  dataTableHeadClass,
  dataTableRowClass,
} from "@/components/admin/shared/DataTableShell";

function parseEventDate(date: string) {
  const [, monthDay] = date.split(", ");
  const [month, day] = (monthDay ?? date).split(" ");
  return { month: (month ?? "").toUpperCase(), day: day ?? "" };
}

export function DashboardOverview() {
  const { records } = useAdminData();
  const events = records.events;
  const orders = records.orders;
  const attendees = records.attendees;

  const totalRevenue = events.reduce((sum, event) => sum + (event.revenue ?? 0), 0);
  const activeEvents = events.filter((event) => event.status === "Published");
  const ticketsSold = events.reduce((sum, event) => sum + (event.attendeeCount ?? 0), 0);
  const checkedIn = attendees.filter((a) => a.checkInStatus === "checked-in").length;
  const checkInRate = attendees.length ? Math.round((checkedIn / attendees.length) * 100) : 0;

  const upcoming = events.slice(0, 3);
  const revenueTrend = events.slice(0, 8).map((event, index) => ({
    label: `Ev ${index + 1}`,
    value: event.revenue ?? 0,
  }));

  const activity = [
    ...orders.slice(0, 2).map((order) => ({
      id: order.id,
      who: order.name,
      action: `placed an order (${order.status.toLowerCase()})`,
      target: order.eventName ?? order.subtitle,
      when: order.updated,
    })),
    ...events.slice(0, 2).map((event) => ({
      id: event.id,
      who: "System",
      action: event.status === "Draft" ? "created draft" : "published event",
      target: event.name,
      when: event.updated,
    })),
  ].slice(0, 4);

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div>
          <h1 className="font-serif-display font-headline-lg text-headline-lg text-on-background">Overview Dashboard</h1>
          <p className="mt-1 font-body-sm text-body-sm text-on-surface-variant">
            Real-time metrics and event status for your workspace.
          </p>
        </div>
        <div className="flex items-center gap-2 rounded-md border border-slate-border bg-surface-container-lowest px-3 py-1.5 shadow-level-1">
          <CalendarCheck size={16} className="text-outline" />
          <span className="font-table-header text-table-header text-on-background">Last 30 days</span>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-gutter">
        <StatCard
          className="col-span-12 md:col-span-6 lg:col-span-3"
          label="TOTAL REVENUE"
          icon={Wallet}
          value={formatNaira(totalRevenue)}
          trend="up"
          trendLabel="vs last month"
          sparkline={events.slice(0, 8).map((event) => event.revenue ?? 0)}
        />
        <StatCard
          className="col-span-12 md:col-span-6 lg:col-span-3"
          label="ACTIVE EVENTS"
          icon={CalendarCheck}
          value={String(activeEvents.length)}
          trend="up"
          trendLabel="new this week"
          sparkline={events.slice(0, 8).map((event) => event.attendeeCount ?? 0)}
        />
        <StatCard
          className="col-span-12 md:col-span-6 lg:col-span-3"
          label="TICKETS SOLD"
          icon={Ticket}
          value={ticketsSold.toLocaleString()}
          trend="flat"
          trendLabel="vs last month"
          sparkline={events.slice(0, 8).map((event) => event.attendeeCount ?? 0)}
          sparklineColor="#464652"
        />
        <StatCard
          className="col-span-12 md:col-span-6 lg:col-span-3"
          label="CHECK-IN RATE"
          icon={Users}
          value={`${checkInRate}%`}
          trendLabel={checkInRate >= 50 ? "Strong momentum" : "Needs attention"}
          tone="brand"
        />

        <div className="col-span-12 flex flex-col rounded-xl border border-slate-border/60 bg-surface-container-lowest/80 shadow-level-1 backdrop-blur-md backdrop-saturate-150 lg:col-span-8">
          <div className="flex items-center justify-between border-b border-slate-border p-5">
            <h3 className="font-headline-md text-headline-md text-on-background">Revenue Overview</h3>
          </div>
          <div className="p-5">
            <RevenueTrendChart data={revenueTrend} valueFormatter={(v) => formatNaira(v)} />
          </div>
        </div>

        <div className="col-span-12 flex flex-col rounded-xl border border-slate-border/60 bg-surface-container-lowest/80 shadow-level-1 backdrop-blur-md backdrop-saturate-150 lg:col-span-4">
          <div className="flex items-center justify-between border-b border-slate-border p-5">
            <h3 className="font-headline-md text-headline-md text-on-background">Upcoming</h3>
            <Link href="/admin/events" className="font-table-header text-table-header text-primary hover:underline">
              View all
            </Link>
          </div>
          <div className="flex-1">
            {upcoming.map((event, index) => {
              const { month, day } = parseEventDate(event.startDate ?? "");
              return (
                <Link
                  key={event.id}
                  href={`/admin/events/${event.id}`}
                  className="flex cursor-pointer gap-4 border-b border-slate-border p-4 transition-colors last:border-0 hover:bg-slate-surface"
                >
                  <div
                    className={`flex w-12 flex-col items-center justify-center rounded-lg border ${
                      index === 0
                        ? "border-primary-fixed bg-surface-container-low text-primary"
                        : "border-slate-border bg-slate-surface text-on-surface-variant"
                    }`}
                  >
                    <span className="font-label-caps text-label-caps leading-none">{month}</span>
                    <span className="mt-1 font-headline-md text-headline-md leading-none">{day}</span>
                  </div>
                  <div className="flex-1">
                    <h4 className="font-table-header text-table-header text-on-background">{event.name}</h4>
                    <p className="mt-1 font-body-sm text-body-sm text-outline">{event.venueName}</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>

        <div className="col-span-12 lg:col-span-8">
          <DataTableShell>
            <div className="border-b border-slate-border p-5">
              <h3 className="font-headline-md text-headline-md text-on-background">Recent Activity</h3>
            </div>
            <Table>
              <TableHeader>
                <TableRow className={dataTableHeaderRowClass}>
                  <TableHead className={dataTableHeadClass}>User / Action</TableHead>
                  <TableHead className={`${dataTableHeadClass} hidden md:table-cell`}>Target</TableHead>
                  <TableHead className={`${dataTableHeadClass} text-right`}>Time</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {activity.map((item) => (
                  <TableRow key={item.id} className={dataTableRowClass}>
                    <TableCell className={dataTableCellClass}>
                      <div className="flex items-center gap-3">
                        <div className="flex size-8 items-center justify-center rounded-full bg-surface-container-high font-body-sm text-body-sm font-bold text-primary">
                          {item.who
                            .split(" ")
                            .map((part) => part[0])
                            .join("")
                            .slice(0, 2)}
                        </div>
                        <div className="font-body-sm text-body-sm text-on-background">
                          <span className="font-semibold">{item.who}</span> {item.action}
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className={`${dataTableCellClass} hidden font-body-sm text-body-sm text-outline md:table-cell`}>
                      {item.target}
                    </TableCell>
                    <TableCell className={`${dataTableCellClass} text-right font-body-sm text-body-sm text-outline`}>
                      {item.when}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </DataTableShell>
        </div>

        <div className="col-span-12 flex flex-col rounded-xl border border-slate-border/60 bg-surface-container-lowest/80 shadow-level-1 backdrop-blur-md backdrop-saturate-150 lg:col-span-4">
          <div className="border-b border-slate-border p-5">
            <h3 className="font-headline-md text-headline-md text-on-background">Needs Attention</h3>
          </div>
          <div className="flex flex-col gap-4 p-5">
            {orders.some((o) => o.paymentStatus === "pending") && (
              <div className="flex items-start gap-3 rounded-md border border-status-cancelled/20 bg-status-cancelled/5 p-3">
                <AlertTriangle size={18} className="mt-0.5 text-status-cancelled" />
                <div>
                  <h4 className="font-table-header text-table-header text-on-background">Pending payments</h4>
                  <p className="mt-1 font-body-sm text-body-sm text-on-surface-variant">
                    {orders.filter((o) => o.paymentStatus === "pending").length} order(s) awaiting confirmation.
                  </p>
                  <Link
                    href="/admin/orders"
                    className="mt-2 inline-block font-label-caps text-label-caps text-status-cancelled hover:underline"
                  >
                    REVIEW ORDERS
                  </Link>
                </div>
              </div>
            )}
            <div className="flex items-start gap-3 rounded-md border border-surface-dim bg-surface-container p-3">
              <Megaphone size={18} className="mt-0.5 text-primary" />
              <div>
                <h4 className="font-table-header text-table-header text-on-background">Marketing draft ready</h4>
                <p className="mt-1 font-body-sm text-body-sm text-on-surface-variant">
                  A campaign is awaiting approval before it goes out to your audience.
                </p>
                <Link
                  href="/admin/campaigns"
                  className="mt-2 inline-block font-label-caps text-label-caps text-primary hover:underline"
                >
                  APPROVE DRAFT
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
