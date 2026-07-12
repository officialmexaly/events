"use client";

import React, { useMemo, useState } from 'react';
import { Download, Plus, Search, Trash2 } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { AdminEntity, AdminRecord, useAdminData } from '@/components/AdminProvider';
import { entityMeta } from '@/components/adminConfig';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow } from
'@/components/ui/Table';
type AdminDataTableProps = {
  entity: AdminEntity;
};
export function AdminDataTable({ entity }: AdminDataTableProps) {
  const router = useRouter();
  const { records, createRecord, deleteRecord } = useAdminData();
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState<string[]>([]);
  const [page, setPage] = useState(1);
  const meta = entityMeta[entity];
  const filtered = useMemo(
    () =>
    records[entity].filter((record) =>
    `${record.name} ${record.subtitle} ${record.status}`.
    toLowerCase().
    includes(query.toLowerCase())
    ),
    [entity, query, records]
  );
  const pageSize = 8;
  const visible = filtered.slice((page - 1) * pageSize, page * pageSize);
  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  function create() {
    const id = createRecord(entity, {
      name: `New ${meta.singular}`,
      subtitle: 'Complete the details to finish setup',
      status: 'Draft',
      value: '—'
    });
    router.push(`/admin/${entity}/${id}`);
  }
  function deleteSelected() {
    selected.forEach((id) => deleteRecord(entity, id));
    setSelected([]);
  }
  return (
    <section className="mt-8 overflow-hidden rounded-2xl border border-slate-200 bg-white">
      <div className="flex flex-col gap-3 border-b border-slate-100 p-4 sm:flex-row sm:items-center sm:justify-between">
        <label className="relative max-w-md flex-1">
          <Search
            size={16}
            className="absolute left-3 top-2.5 text-slate-400" />

          <Input
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setPage(1);
            }}
            className="pl-9"
            placeholder={`Search ${meta.plural.toLowerCase()}`} />

        </label>
        <div className="flex gap-2">
          {selected.length > 0 &&
          <Button size="sm" variant="destructive" onClick={deleteSelected}>
              <Trash2 size={14} /> Delete {selected.length}
            </Button>
          }
          <Button size="sm" variant="outline">
            <Download size={14} /> Export
          </Button>
          <Button size="sm" onClick={create}>
            <Plus size={15} /> New {meta.singular}
          </Button>
        </div>
      </div>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-10">
              <input
                type="checkbox"
                aria-label="Select all records"
                checked={
                visible.length > 0 &&
                visible.every((record) => selected.includes(record.id))
                }
                onChange={(event) =>
                setSelected(
                  event.target.checked ?
                  visible.map((record) => record.id) :
                  []
                )
                } />

            </TableHead>
            <TableHead>Name</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Value</TableHead>
            <TableHead>Updated</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {visible.map((record) =>
          <RecordRow
            key={record.id}
            record={record}
            selected={selected.includes(record.id)}
            onSelect={(checked) =>
            setSelected((current) =>
            checked ?
            [...current, record.id] :
            current.filter((id) => id !== record.id)
            )
            }
            onOpen={() => router.push(`/admin/${entity}/${record.id}`)} />

          )}
        </TableBody>
      </Table>
      {visible.length === 0 &&
      <div className="p-12 text-center text-sm text-slate-500">
          No records match this search. Create a new {meta.singular} to get
          started.
        </div>
      }
      <div className="flex items-center justify-between border-t border-slate-100 px-4 py-3 text-sm text-slate-500">
        <span>{filtered.length} records</span>
        <div className="flex gap-2">
          <Button
            size="sm"
            variant="outline"
            disabled={page === 1}
            onClick={() => setPage((value) => value - 1)}>

            Previous
          </Button>
          <span className="px-2 py-1">
            Page {page} of {totalPages}
          </span>
          <Button
            size="sm"
            variant="outline"
            disabled={page === totalPages}
            onClick={() => setPage((value) => value + 1)}>

            Next
          </Button>
        </div>
      </div>
    </section>);

}
function RecordRow({
  record,
  selected,
  onSelect,
  onOpen




}: {record: AdminRecord;selected: boolean;onSelect: (checked: boolean) => void;onOpen: () => void;}) {
  const statusStyle =
  record.status === 'Draft' || record.status === 'Pending' ?
  'border-amber-200 bg-amber-50 text-amber-700' :
  'border-emerald-200 bg-emerald-50 text-emerald-700';
  return (
    <TableRow className="cursor-pointer" onClick={onOpen}>
      <TableCell onClick={(event) => event.stopPropagation()}>
        <input
          type="checkbox"
          checked={selected}
          onChange={(event) => onSelect(event.target.checked)}
          aria-label={`Select ${record.name}`} />

      </TableCell>
      <TableCell>
        <p className="font-medium">{record.name}</p>
        <p className="mt-0.5 text-xs text-slate-500">{record.subtitle}</p>
      </TableCell>
      <TableCell>
        <Badge variant="outline" className={statusStyle}>
          {record.status}
        </Badge>
      </TableCell>
      <TableCell className="font-medium">{record.value}</TableCell>
      <TableCell className="text-sm text-slate-500">{record.updated}</TableCell>
    </TableRow>);

}
