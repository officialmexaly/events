"use client";

import { useCallback, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { CheckCircle2, Circle, Download, Pencil, Plus, Trash2 } from "lucide-react";
import type { RowSelectionState } from "@tanstack/react-table";

import { AdminRecord, useAdminData } from "@/components/AdminProvider";
import { entityMeta } from "@/components/adminConfig";
import { Button } from "@/components/ui/Button";
import { FilterField, FiltersPopover } from "@/components/admin/shared/FiltersPopover";
import { DataTable, type ColumnDef } from "@/components/admin/shared/DataTable";
import { ListPageHeader } from "@/components/admin/shared/ListPageHeader";
import { ListToolbar } from "@/components/admin/shared/ListToolbar";

const PAGE_SIZE = 8;

function initials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export function AudienceCrmView() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { records, createRecord, deleteRecord } = useAdminData();
  const meta = entityMeta.attendees;

  // Seeds from ?q= so links like an event's "Attendees" connection chip land
  // here pre-filtered to that event, instead of the full unfiltered list.
  const [query, setQuery] = useState(() => searchParams.get("q") ?? "");
  const [checkInFilter, setCheckInFilter] = useState<string>("all");
  const [sortBy, setSortBy] = useState<"name" | "event" | "checkin">("name");
  const [rowSelection, setRowSelection] = useState<RowSelectionState>({});

  const filtered = useMemo(() => {
    const rows = records.attendees.filter((attendee) => {
      const matchesQuery = `${attendee.name} ${attendee.email ?? ""} ${attendee.eventName ?? ""} ${attendee.ticketType ?? ""}`
        .toLowerCase()
        .includes(query.toLowerCase());
      const matchesCheckIn = checkInFilter === "all" || attendee.checkInStatus === checkInFilter;
      return matchesQuery && matchesCheckIn;
    });
    return [...rows].sort((a, b) => {
      if (sortBy === "name") return a.name.localeCompare(b.name);
      if (sortBy === "event") return (a.eventName ?? "").localeCompare(b.eventName ?? "");
      return (a.checkInStatus ?? "").localeCompare(b.checkInStatus ?? "");
    });
  }, [records.attendees, query, checkInFilter, sortBy]);

  const activeFilterCount = checkInFilter === "all" ? 0 : 1;
  const selectedIds = Object.keys(rowSelection).filter((id) => rowSelection[id]);

  const deleteSelected = useCallback(() => {
    selectedIds.forEach((id) => deleteRecord("attendees", id));
    setRowSelection({});
  }, [selectedIds, deleteRecord]);

  function createAttendee() {
    const id = createRecord("attendees", {
      name: `New ${meta.singular}`,
      subtitle: "Complete the details to finish setup",
      status: "Registered",
      value: "—",
      checkInStatus: "not-checked-in",
    });
    router.push(`/admin/attendees/${id}`);
  }

  const columns = useMemo<ColumnDef<AdminRecord, any>[]>(
    () => [
      {
        id: "select",
        header: ({ table }) => (
          <input
            type="checkbox"
            aria-label="Select all attendees"
            checked={table.getIsAllPageRowsSelected()}
            onChange={table.getToggleAllPageRowsSelectedHandler()}
          />
        ),
        cell: ({ row }) => (
          <input
            type="checkbox"
            checked={row.getIsSelected()}
            onChange={row.getToggleSelectedHandler()}
            aria-label={`Select ${row.original.name}`}
          />
        ),
        meta: { headClassName: "w-10" },
      },
      {
        accessorKey: "name",
        header: "Attendee",
        cell: ({ row }) => (
          <div className="flex items-center gap-3">
            <span className="flex size-8 items-center justify-center rounded-full bg-surface-container-high font-body-sm text-body-sm font-bold text-primary">
              {initials(row.original.name)}
            </span>
            <div>
              <p className="font-table-header text-table-header text-on-background">{row.original.name}</p>
              <p className="mt-0.5 font-body-sm text-body-sm text-outline">{row.original.email}</p>
            </div>
          </div>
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
        cell: ({ row }) => (
          <span className="rounded-full bg-surface-container px-2.5 py-1 font-table-header text-table-header text-on-background">
            {row.original.ticketType}
          </span>
        ),
      },
      {
        accessorKey: "checkInStatus",
        header: "Status",
        cell: ({ row }) =>
          row.original.checkInStatus === "checked-in" ? (
            <span className="inline-flex items-center gap-1.5 font-table-header text-table-header text-status-active">
              <CheckCircle2 size={15} /> Checked in
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 font-table-header text-table-header text-status-draft">
              <Circle size={15} /> Pending
            </span>
          ),
      },
      {
        id: "actions",
        header: "Actions",
        cell: ({ row }) => (
          <div className="flex items-center justify-end gap-1 opacity-0 transition-opacity group-hover:opacity-100">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                router.push(`/admin/attendees/${row.original.id}`);
              }}
              className="rounded p-1.5 text-on-surface-variant hover:bg-slate-surface hover:text-primary"
              aria-label={`Edit ${row.original.name}`}
            >
              <Pencil size={14} />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                deleteRecord("attendees", row.original.id);
              }}
              className="rounded p-1.5 text-on-surface-variant hover:bg-status-cancelled/10 hover:text-status-cancelled"
              aria-label={`Delete ${row.original.name}`}
            >
              <Trash2 size={14} />
            </button>
          </div>
        ),
        meta: { headClassName: "w-20 text-right" },
      },
    ],
    [router, deleteRecord]
  );

  return (
    <div className="flex flex-col gap-6">
      <ListPageHeader
        title={meta.plural}
        description={meta.description}
        action={
          <Button onClick={createAttendee} className="h-8 gap-2 bg-primary text-on-primary hover:bg-primary-container">
            <Plus size={16} />
            New {meta.singular}
          </Button>
        }
      />

      <DataTable
        data={filtered}
        columns={columns}
        getRowId={(record) => record.id}
        rowSelection={rowSelection}
        onRowSelectionChange={setRowSelection}
        pageSize={PAGE_SIZE}
        emptyMessage="No attendees match this search."
        toolbar={
          <ListToolbar
            searchValue={query}
            onSearchChange={setQuery}
            searchPlaceholder="Search attendees, events..."
            extras={
              <>
                <FiltersPopover activeCount={activeFilterCount} onClear={() => setCheckInFilter("all")}>
                  <FilterField label="Check-in status">
                    <select
                      value={checkInFilter}
                      onChange={(e) => setCheckInFilter(e.target.value)}
                      className="h-9 rounded-md border border-slate-border bg-surface-container-lowest px-2 font-body-sm text-body-sm text-on-background"
                    >
                      <option value="all">All attendees</option>
                      <option value="checked-in">Checked in</option>
                      <option value="not-checked-in">Not checked in</option>
                    </select>
                  </FilterField>
                </FiltersPopover>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                  aria-label="Sort attendees"
                  className="h-9 rounded-md border border-slate-border bg-surface-container-lowest px-2 font-body-sm text-body-sm text-on-background"
                >
                  <option value="name">Sort: Name</option>
                  <option value="event">Sort: Event</option>
                  <option value="checkin">Sort: Check-in status</option>
                </select>
                <Button size="sm" variant="outline">
                  <Download size={14} /> Export
                </Button>
              </>
            }
            selectedCount={selectedIds.length}
            onClearSelection={() => setRowSelection({})}
            onDeleteSelected={deleteSelected}
          />
        }
      />
    </div>
  );
}
