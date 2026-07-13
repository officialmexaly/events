"use client";

import { useCallback, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  CalendarRange,
  Copy,
  LayoutGrid,
  List,
  MapPin,
  Pencil,
  Plus,
  Search,
  Trash2,
} from "lucide-react";
import type { RowSelectionState } from "@tanstack/react-table";

import { AdminRecord, useAdminData } from "@/components/AdminProvider";
import { entityMeta } from "@/components/adminConfig";
import { formatNaira } from "@/data/events";
import { Button } from "@/components/ui/Button";
import { StatusPill } from "@/components/admin/shared/StatusPill";
import { FilterField, FiltersPopover } from "@/components/admin/shared/FiltersPopover";
import { DataTable, type ColumnDef } from "@/components/admin/shared/DataTable";
import { ListPageHeader } from "@/components/admin/shared/ListPageHeader";
import { ListToolbar } from "@/components/admin/shared/ListToolbar";

const PAGE_SIZE = 8;
type ViewMode = "list" | "grid";

export function EventsListView() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { records, createRecord, deleteRecord } = useAdminData();
  const meta = entityMeta.events;

  // Seeds from ?q= so a record's connection chips (e.g. a Venue's linked
  // Events) land here pre-filtered instead of the full unfiltered list.
  const [query, setQuery] = useState(() => searchParams.get("q") ?? "");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [rowSelection, setRowSelection] = useState<RowSelectionState>({});
  const [gridPage, setGridPage] = useState(1);
  const [view, setView] = useState<ViewMode>("list");

  const filtered = useMemo(() => {
    return records.events.filter((event) => {
      const matchesQuery = `${event.name} ${event.venueName ?? event.subtitle} ${event.status}`
        .toLowerCase()
        .includes(query.toLowerCase());
      const matchesStatus = statusFilter === "all" || event.status.toLowerCase() === statusFilter;
      return matchesQuery && matchesStatus;
    });
  }, [records.events, query, statusFilter]);

  const activeFilterCount = statusFilter === "all" ? 0 : 1;
  const selectedIds = Object.keys(rowSelection).filter((id) => rowSelection[id]);

  const gridTotalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const gridVisible = filtered.slice((gridPage - 1) * PAGE_SIZE, gridPage * PAGE_SIZE);

  function createEvent() {
    const id = createRecord("events", {
      name: `New ${meta.singular}`,
      subtitle: "Complete the details to finish setup",
      status: "Draft",
      value: "0 sold",
    });
    router.push(`/admin/events/${id}`);
  }

  const duplicateEvent = useCallback(
    (id: string) => {
      const source = records.events.find((event) => event.id === id);
      if (!source) return;
      const newId = createRecord("events", {
        ...source,
        name: `${source.name} (copy)`,
        status: "Draft",
      });
      router.push(`/admin/events/${newId}`);
    },
    [records.events, createRecord, router]
  );

  function deleteSelected() {
    selectedIds.forEach((id) => deleteRecord("events", id));
    setRowSelection({});
  }

  const columns = useMemo<ColumnDef<AdminRecord, any>[]>(
    () => [
      {
        id: "select",
        header: ({ table }) => (
          <input
            type="checkbox"
            aria-label="Select all events"
            checked={table.getIsAllPageRowsSelected()}
            onChange={table.getToggleAllPageRowsSelectedHandler()}
          />
        ),
        cell: ({ row }) => (
          <input
            type="checkbox"
            checked={row.getIsSelected()}
            onChange={row.getToggleSelectedHandler()}
            onClick={(event) => event.stopPropagation()}
            aria-label={`Select ${row.original.name}`}
          />
        ),
        meta: { headClassName: "w-10" },
      },
      {
        accessorKey: "name",
        header: "Event",
        cell: ({ row }) => (
          <>
            <p className="font-table-header text-table-header text-on-background">{row.original.name}</p>
            <p className="mt-0.5 font-body-sm text-body-sm text-outline">{row.original.id}</p>
          </>
        ),
      },
      {
        accessorKey: "status",
        header: "Status",
        cell: ({ row }) => <StatusPill status={row.original.status} />,
      },
      {
        id: "dateVenue",
        header: "Date & venue",
        cell: ({ row }) => (
          <>
            <p className="font-body-sm text-body-sm text-on-background">{row.original.startDate}</p>
            <p className="mt-0.5 flex items-center gap-1 font-body-sm text-body-sm text-outline">
              <MapPin size={12} /> {row.original.venueName}
            </p>
          </>
        ),
        meta: { headClassName: "hidden md:table-cell", cellClassName: "hidden md:table-cell" },
      },
      {
        id: "attendees",
        header: "Attendees",
        cell: ({ row }) => {
          const capacity = row.original.capacity ?? 0;
          const attendeeCount = row.original.attendeeCount ?? 0;
          const percent = capacity > 0 ? Math.min(100, Math.round((attendeeCount / capacity) * 100)) : 0;
          return (
            <div className="flex items-center gap-2">
              <div className="h-1.5 w-20 overflow-hidden rounded-full bg-surface-container-high">
                <div className="h-full rounded-full bg-secondary" style={{ width: `${percent}%` }} />
              </div>
              <span className="font-body-sm text-body-sm text-on-surface-variant">
                {attendeeCount}/{capacity}
              </span>
            </div>
          );
        },
        meta: { headClassName: "hidden lg:table-cell", cellClassName: "hidden lg:table-cell" },
      },
      {
        accessorKey: "revenue",
        header: "Revenue",
        cell: ({ row }) => (
          <span className="font-table-header text-table-header text-on-background">
            {formatNaira(row.original.revenue ?? 0)}
          </span>
        ),
        meta: { headClassName: "text-right", cellClassName: "text-right" },
      },
      {
        id: "actions",
        header: "Actions",
        cell: ({ row }) => {
          const event = row.original;
          return (
            <div className="flex items-center justify-end gap-1 opacity-0 transition-opacity group-hover:opacity-100">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  router.push(`/admin/events/${event.id}`);
                }}
                className="rounded p-1.5 text-on-surface-variant hover:bg-slate-surface hover:text-primary"
                aria-label={`Edit ${event.name}`}
              >
                <Pencil size={14} />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  duplicateEvent(event.id);
                }}
                className="rounded p-1.5 text-on-surface-variant hover:bg-slate-surface hover:text-primary"
                aria-label={`Duplicate ${event.name}`}
              >
                <Copy size={14} />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  deleteRecord("events", event.id);
                }}
                className="rounded p-1.5 text-on-surface-variant hover:bg-status-cancelled/10 hover:text-status-cancelled"
                aria-label={`Delete ${event.name}`}
              >
                <Trash2 size={14} />
              </button>
            </div>
          );
        },
        meta: { headClassName: "w-24 text-right" },
      },
    ],
    [router, deleteRecord, duplicateEvent]
  );

  const toolbar = (
    <ListToolbar
      searchValue={query}
      onSearchChange={(value) => {
        setQuery(value);
        setGridPage(1);
      }}
      searchPlaceholder="Search events, venues..."
      extras={
        <>
          <FiltersPopover activeCount={activeFilterCount} onClear={() => setStatusFilter("all")}>
            <FilterField label="Status">
              <select
                value={statusFilter}
                onChange={(event) => setStatusFilter(event.target.value)}
                className="h-9 rounded-md border border-slate-border bg-surface-container-lowest px-2 font-body-sm text-body-sm text-on-background"
              >
                <option value="all">All statuses</option>
                <option value="published">Published</option>
                <option value="draft">Draft</option>
              </select>
            </FilterField>
          </FiltersPopover>
          <div className="flex items-center gap-1 rounded-md border border-slate-border p-0.5">
            <button
              type="button"
              onClick={() => setView("list")}
              aria-label="List view"
              className={`rounded p-1.5 transition-colors ${
                view === "list" ? "bg-primary text-on-primary" : "text-on-surface-variant hover:bg-slate-surface"
              }`}
            >
              <List size={15} />
            </button>
            <button
              type="button"
              onClick={() => setView("grid")}
              aria-label="Grid view"
              className={`rounded p-1.5 transition-colors ${
                view === "grid" ? "bg-primary text-on-primary" : "text-on-surface-variant hover:bg-slate-surface"
              }`}
            >
              <LayoutGrid size={15} />
            </button>
            <button
              type="button"
              disabled
              aria-label="Calendar view (coming soon)"
              title="Calendar view (coming soon)"
              className="cursor-not-allowed rounded p-1.5 text-outline-variant"
            >
              <CalendarRange size={15} />
            </button>
          </div>
        </>
      }
      selectedCount={view === "list" ? selectedIds.length : 0}
      onClearSelection={() => setRowSelection({})}
      onDeleteSelected={deleteSelected}
    />
  );

  return (
    <div className="flex flex-col gap-6">
      <ListPageHeader
        title={meta.plural}
        description={meta.description}
        action={
          <Button onClick={createEvent} className="h-8 gap-2 bg-primary text-on-primary hover:bg-primary-container">
            <Plus size={16} />
            New event
          </Button>
        }
      />

      {view === "list" ? (
        <DataTable
          data={filtered}
          columns={columns}
          getRowId={(record) => record.id}
          rowSelection={rowSelection}
          onRowSelectionChange={setRowSelection}
          onRowClick={(event) => router.push(`/admin/events/${event.id}`)}
          emptyMessage="No events match this search. Create a new event to get started."
          pageSize={PAGE_SIZE}
          toolbar={toolbar}
        />
      ) : (
        <div className="overflow-hidden rounded-xl border border-slate-border/60 bg-surface-container-lowest/80 shadow-level-1 backdrop-blur-md backdrop-saturate-150">
          {toolbar}
          <div className="grid grid-cols-1 gap-4 p-4 sm:grid-cols-2 xl:grid-cols-3">
            {gridVisible.map((event) => (
              <button
                key={event.id}
                onClick={() => router.push(`/admin/events/${event.id}`)}
                className="flex flex-col gap-3 rounded-xl border border-slate-border/60 p-4 text-left transition-colors hover:border-primary/30 hover:bg-slate-surface"
              >
                <div className="flex items-start justify-between">
                  <StatusPill status={event.status} />
                  <span className="font-table-header text-table-header text-on-background">
                    {formatNaira(event.revenue ?? 0)}
                  </span>
                </div>
                <div>
                  <h3 className="font-table-header text-table-header text-on-background">{event.name}</h3>
                  <p className="mt-1 flex items-center gap-1 font-body-sm text-body-sm text-outline">
                    <MapPin size={12} /> {event.venueName}
                  </p>
                </div>
                <p className="font-body-sm text-body-sm text-on-surface-variant">{event.startDate}</p>
              </button>
            ))}
          </div>

          {gridVisible.length === 0 && (
            <div className="p-12 text-center font-body-sm text-body-sm text-on-surface-variant">
              No events match this search. Create a new event to get started.
            </div>
          )}

          <div className="flex items-center justify-between border-t border-slate-border px-table-cell-x py-3 font-body-sm text-body-sm text-on-surface-variant">
            <span>{filtered.length} records</span>
            <div className="flex items-center gap-2">
              <Button size="sm" variant="outline" disabled={gridPage === 1} onClick={() => setGridPage((p) => Math.max(1, p - 1))}>
                Previous
              </Button>
              <span className="px-2 font-table-header text-table-header text-on-background">
                Page {gridPage} of {gridTotalPages}
              </span>
              <Button
                size="sm"
                variant="outline"
                disabled={gridPage === gridTotalPages}
                onClick={() => setGridPage((p) => Math.min(gridTotalPages, p + 1))}
              >
                Next
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
