"use client";

import { useCallback, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { CreditCard, Download, Pencil, Receipt, TicketCheck, Clock, Trash2 } from "lucide-react";

import { AdminRecord, useAdminData } from "@/components/AdminProvider";
import { entityMeta } from "@/components/adminConfig";
import { formatNaira } from "@/data/events";
import { Button } from "@/components/ui/Button";
import { StatCard } from "@/components/admin/shared/StatCard";
import { RevenueTrendChart } from "@/components/admin/shared/RevenueTrendChart";
import { DataTable, type ColumnDef } from "@/components/admin/shared/DataTable";
import { ListPageHeader } from "@/components/admin/shared/ListPageHeader";

const PAGE_SIZE = 8;

export function SalesRevenueView() {
  const searchParams = useSearchParams();
  const { records, deleteRecord } = useAdminData();
  const meta = entityMeta.orders;
  // Seeds from ?event= so an event's "Orders" connection chip lands here
  // pre-scoped to that event instead of the full unfiltered list.
  const [scope, setScope] = useState(() => searchParams.get("event") ?? "all");

  const orders = records.orders;
  const events = records.events;

  const scopedOrders = useMemo(
    () => (scope === "all" ? orders : orders.filter((order) => order.eventName === scope)),
    [orders, scope]
  );

  const grossRevenue = scopedOrders
    .filter((order) => order.paymentStatus !== "refunded")
    .reduce((sum, order) => sum + (order.amount ?? 0), 0);
  const ticketsIssued = scopedOrders.length;
  const avgOrderValue = ticketsIssued ? Math.round(grossRevenue / ticketsIssued) : 0;
  const pendingSettlements = scopedOrders.filter((order) => order.paymentStatus === "pending").length;

  const trend = events.slice(0, 8).map((event, index) => ({
    label: `Wk ${index + 1}`,
    value: event.revenue ?? 0,
  }));

  const tierBreakdown = useMemo(() => {
    const map = new Map<string, number>();
    scopedOrders.forEach((order) => {
      const key = order.ticketType ?? "Other";
      map.set(key, (map.get(key) ?? 0) + (order.amount ?? 0));
    });
    const total = [...map.values()].reduce((sum, v) => sum + v, 0) || 1;
    return [...map.entries()].map(([label, value]) => ({
      label,
      value,
      percent: Math.round((value / total) * 100),
    }));
  }, [scopedOrders]);

  const deleteOrder = useCallback((id: string) => deleteRecord("orders", id), [deleteRecord]);

  const columns = useMemo<ColumnDef<AdminRecord, any>[]>(
    () => [
      {
        accessorKey: "id",
        header: "#",
        cell: ({ row }) => row.original.id,
        meta: { cellClassName: "font-body-sm text-body-sm text-outline" },
      },
      {
        accessorKey: "name",
        header: "Attendee / Email",
        cell: ({ row }) => (
          <>
            <p className="font-table-header text-table-header text-on-background">{row.original.name}</p>
            <p className="mt-0.5 font-body-sm text-body-sm text-outline">{row.original.email}</p>
          </>
        ),
      },
      {
        accessorKey: "eventName",
        header: "Event",
        cell: ({ row }) => row.original.eventName,
        meta: {
          headClassName: "hidden md:table-cell",
          cellClassName: "hidden font-body-sm text-body-sm text-on-background md:table-cell",
        },
      },
      {
        accessorKey: "ticketType",
        header: "Ticket type",
        cell: ({ row }) => row.original.ticketType,
        meta: {
          headClassName: "hidden lg:table-cell",
          cellClassName: "hidden font-body-sm text-body-sm text-on-background lg:table-cell",
        },
      },
      {
        accessorKey: "amount",
        header: "Amount",
        cell: ({ row }) => (
          <span className={row.original.paymentStatus === "refunded" ? "text-outline line-through" : "text-on-background"}>
            {formatNaira(row.original.amount ?? 0)}
          </span>
        ),
        meta: {
          headClassName: "text-right",
          cellClassName: "text-right font-table-header text-table-header",
        },
      },
      {
        accessorKey: "paymentStatus",
        header: "Status",
        cell: ({ row }) =>
          row.original.paymentStatus === "pending" ? (
            <span className="inline-flex items-center gap-1.5 font-table-header text-table-header text-status-draft">
              <span className="size-1.5 animate-pulse rounded-full bg-status-draft" />
              Pending
            </span>
          ) : row.original.paymentStatus === "refunded" ? (
            <span className="font-table-header text-table-header text-status-cancelled">Refunded</span>
          ) : (
            <span className="font-table-header text-table-header text-status-active">Completed</span>
          ),
      },
      {
        id: "actions",
        header: "Actions",
        cell: ({ row }) => (
          <div className="flex items-center justify-end gap-1 opacity-0 transition-opacity group-hover:opacity-100">
            <button
              type="button"
              className="rounded p-1.5 text-on-surface-variant hover:bg-slate-surface hover:text-primary"
              aria-label={`Edit order ${row.original.id}`}
            >
              <Pencil size={14} />
            </button>
            <button
              type="button"
              onClick={() => deleteOrder(row.original.id)}
              className="rounded p-1.5 text-on-surface-variant hover:bg-status-cancelled/10 hover:text-status-cancelled"
              aria-label={`Delete order ${row.original.id}`}
            >
              <Trash2 size={14} />
            </button>
          </div>
        ),
        meta: { headClassName: "w-16 text-right" },
      },
    ],
    [deleteOrder]
  );

  return (
    <div className="flex flex-col gap-8">
      <ListPageHeader
        title="Revenue Intelligence"
        description={meta.description}
        action={
          <div className="flex flex-wrap items-center gap-2">
            <select
              value={scope}
              onChange={(e) => setScope(e.target.value)}
              aria-label="Filter by event"
              className="h-9 rounded-md border border-slate-border bg-surface-container-lowest px-3 font-body-sm text-body-sm text-on-background"
            >
              <option value="all">All events</option>
              {[...new Set(events.map((event) => event.name))].map((name) => (
                <option key={name} value={name}>
                  {name}
                </option>
              ))}
            </select>
            <Button size="sm" variant="outline">
              <Download size={14} /> Export CSV
            </Button>
          </div>
        }
      />

      <div className="grid grid-cols-12 gap-gutter">
        <StatCard
          className="col-span-12 md:col-span-6 lg:col-span-3"
          label="TOTAL GROSS REVENUE"
          icon={CreditCard}
          value={formatNaira(grossRevenue)}
          trend="up"
          trendLabel="vs last period"
        />
        <StatCard
          className="col-span-12 md:col-span-6 lg:col-span-3"
          label="TICKETS ISSUED"
          icon={TicketCheck}
          value={ticketsIssued.toLocaleString()}
          trend="up"
          trendLabel="vs last period"
        />
        <StatCard
          className="col-span-12 md:col-span-6 lg:col-span-3"
          label="AVG ORDER VALUE"
          icon={Receipt}
          value={formatNaira(avgOrderValue)}
          trend="down"
          trendLabel="vs last period"
        />
        <StatCard
          className="col-span-12 md:col-span-6 lg:col-span-3"
          label="PENDING SETTLEMENTS"
          icon={Clock}
          value={String(pendingSettlements)}
          tone="brand"
          trendLabel={pendingSettlements > 0 ? "Needs review" : "All clear"}
        />

        <div className="col-span-12 rounded-xl border border-slate-border/60 bg-surface-container-lowest/80 shadow-level-1 backdrop-blur-md backdrop-saturate-150 lg:col-span-8">
          <div className="border-b border-slate-border p-5">
            <h3 className="font-headline-md text-headline-md text-on-background">Revenue Trajectory</h3>
          </div>
          <div className="p-5">
            <RevenueTrendChart data={trend} color="#006a62" valueFormatter={(v) => formatNaira(v)} />
          </div>
        </div>

        <div className="col-span-12 rounded-xl border border-slate-border/60 bg-surface-container-lowest/80 p-5 shadow-level-1 backdrop-blur-md backdrop-saturate-150 lg:col-span-4">
          <h3 className="font-headline-md text-headline-md text-on-background">Sales by Tier</h3>
          <div className="mt-5 flex flex-col gap-4">
            {tierBreakdown.map((tier) => (
              <div key={tier.label}>
                <div className="flex items-center justify-between font-body-sm text-body-sm text-on-background">
                  <span>{tier.label}</span>
                  <span className="font-table-header text-table-header">{formatNaira(tier.value)}</span>
                </div>
                <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-surface-container-high">
                  <div className="h-full rounded-full bg-primary" style={{ width: `${tier.percent}%` }} />
                </div>
              </div>
            ))}
            {tierBreakdown.length === 0 && (
              <p className="font-body-sm text-body-sm text-on-surface-variant">No sales recorded yet.</p>
            )}
          </div>
        </div>
      </div>

      <DataTable
        data={scopedOrders}
        columns={columns}
        getRowId={(record) => record.id}
        pageSize={PAGE_SIZE}
        emptyMessage="No transactions for this scope yet."
        toolbar={
          <div className="border-b border-slate-border p-5">
            <h3 className="font-headline-md text-headline-md text-on-background">Recent Transactions</h3>
          </div>
        }
      />
    </div>
  );
}
