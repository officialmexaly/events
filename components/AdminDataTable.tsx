"use client";

import React, { useMemo, useState } from 'react';
import { Download, Plus } from 'lucide-react';
import { useRouter, useSearchParams } from 'next/navigation';
import type { RowSelectionState } from '@tanstack/react-table';
import { AdminEntity, AdminRecord, useAdminData } from '@/components/AdminProvider';
import { entityMeta } from '@/components/adminConfig';
import { Button } from '@/components/ui/Button';
import { StatusPill } from '@/components/admin/shared/StatusPill';
import { FilterField, FiltersPopover } from '@/components/admin/shared/FiltersPopover';
import { DataTable, type ColumnDef } from '@/components/admin/shared/DataTable';
import { ListPageHeader } from '@/components/admin/shared/ListPageHeader';
import { ListToolbar } from '@/components/admin/shared/ListToolbar';

type AdminDataTableProps = {
  entity: AdminEntity;
};

export function AdminDataTable({ entity }: AdminDataTableProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { records, createRecord, deleteRecord } = useAdminData();
  const meta = entityMeta[entity];

  // Seeds from ?q= so an event's connection chips (Ticket Types, Promo
  // Codes, Refunds) land here pre-filtered instead of the full unfiltered
  // list — these entities embed the event name in their subtitle text.
  const [query, setQuery] = useState(() => searchParams.get('q') ?? '');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [rowSelection, setRowSelection] = useState<RowSelectionState>({});

  // Status vocabularies differ per entity (Active/Draft vs Sent/Draft vs
  // Paid/Pending/Refunded, etc.), so the filter options are derived from
  // whatever statuses actually appear in this entity's records rather than
  // a fixed, potentially-fabricated list.
  const statusOptions = useMemo(
    () => Array.from(new Set(records[entity].map((record) => record.status))).sort(),
    [entity, records]
  );

  const filtered = useMemo(
    () =>
      records[entity].filter((record) => {
        const matchesQuery = `${record.name} ${record.subtitle} ${record.status}`
          .toLowerCase()
          .includes(query.toLowerCase());
        const matchesStatus = statusFilter === 'all' || record.status.toLowerCase() === statusFilter.toLowerCase();
        return matchesQuery && matchesStatus;
      }),
    [entity, query, statusFilter, records]
  );

  const activeFilterCount = statusFilter === 'all' ? 0 : 1;
  const selectedIds = Object.keys(rowSelection).filter((id) => rowSelection[id]);

  const columns = useMemo<ColumnDef<AdminRecord, any>[]>(
    () => [
      {
        id: 'select',
        header: ({ table }) => (
          <input
            type="checkbox"
            aria-label="Select all records"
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
        meta: { headClassName: 'w-10' },
      },
      {
        accessorKey: 'name',
        header: 'Name',
        cell: ({ row }) => (
          <>
            <p className="font-table-header text-table-header text-on-background">{row.original.name}</p>
            <p className="mt-0.5 font-body-sm text-body-sm text-outline">{row.original.subtitle}</p>
          </>
        ),
      },
      {
        accessorKey: 'status',
        header: 'Status',
        cell: ({ row }) => <StatusPill status={row.original.status} />,
      },
      {
        accessorKey: 'value',
        header: 'Value',
        cell: ({ row }) => (
          <span className="font-table-header text-table-header text-on-background">{row.original.value}</span>
        ),
      },
      {
        accessorKey: 'updated',
        header: 'Updated',
        cell: ({ row }) => (
          <span className="font-body-sm text-body-sm text-on-surface-variant">{row.original.updated}</span>
        ),
      },
    ],
    []
  );

  function create() {
    const id = createRecord(entity, {
      name: `New ${meta.singular}`,
      subtitle: 'Complete the details to finish setup',
      status: 'Draft',
      value: '—',
    });
    router.push(`/admin/${entity}/${id}`);
  }

  function deleteSelected() {
    selectedIds.forEach((id) => deleteRecord(entity, id));
    setRowSelection({});
  }

  return (
    <div className="flex flex-col gap-6">
      <ListPageHeader
        title={meta.plural}
        description={meta.description}
        action={
          <Button onClick={create} className="h-8 gap-2 bg-primary text-on-primary hover:bg-primary-container">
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
        onRowClick={(record) => router.push(`/admin/${entity}/${record.id}`)}
        emptyMessage={`No records match this search. Create a new ${meta.singular} to get started.`}
        toolbar={
          <ListToolbar
            searchValue={query}
            onSearchChange={setQuery}
            searchPlaceholder={`Search ${meta.plural.toLowerCase()}`}
            extras={
              <>
                <FiltersPopover activeCount={activeFilterCount} onClear={() => setStatusFilter('all')}>
                  <FilterField label="Status">
                    <select
                      value={statusFilter}
                      onChange={(event) => setStatusFilter(event.target.value)}
                      className="h-9 rounded-md border border-slate-border bg-surface-container-lowest px-2 font-body-sm text-body-sm text-on-background"
                    >
                      <option value="all">All statuses</option>
                      {statusOptions.map((status) => (
                        <option key={status} value={status}>
                          {status}
                        </option>
                      ))}
                    </select>
                  </FilterField>
                </FiltersPopover>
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
