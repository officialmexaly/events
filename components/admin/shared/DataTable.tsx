"use client";

import {
  ColumnDef,
  OnChangeFn,
  RowSelectionState,
  flexRender,
  getCoreRowModel,
  getPaginationRowModel,
  useReactTable,
} from "@tanstack/react-table";

import { cn } from "@/lib/utils";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/Table";
import {
  DataTablePagination,
  DataTableShell,
  dataTableCellClass,
  dataTableHeaderRowClass,
  dataTableHeadClass,
  dataTableRowClass,
} from "@/components/admin/shared/DataTableShell";

export type { ColumnDef };

type DataTableProps<TData> = {
  data: TData[];
  columns: ColumnDef<TData, any>[];
  getRowId?: (row: TData) => string;
  onRowClick?: (row: TData) => void;
  pageSize?: number;
  rowSelection?: RowSelectionState;
  onRowSelectionChange?: OnChangeFn<RowSelectionState>;
  emptyMessage?: string;
  toolbar?: React.ReactNode;
};

/** Shared TanStack Table wrapper rendered with the Gatherly Studio data-table
 * chrome (sticky tonal header, teal row-hover tint, shared pagination). Pages
 * own their own filter/search state and pass already-filtered `data` in —
 * this component only handles rendering, sorting-free row layout, and
 * pagination/selection wiring. */
export function DataTable<TData>({
  data,
  columns,
  getRowId,
  onRowClick,
  pageSize = 8,
  rowSelection,
  onRowSelectionChange,
  emptyMessage = "No records match this search.",
  toolbar,
}: DataTableProps<TData>) {
  const table = useReactTable({
    data,
    columns,
    getRowId,
    state: rowSelection !== undefined ? { rowSelection } : undefined,
    onRowSelectionChange,
    enableRowSelection: !!onRowSelectionChange,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    initialState: { pagination: { pageSize } },
  });

  const rows = table.getRowModel().rows;
  const { pageIndex } = table.getState().pagination;

  return (
    <DataTableShell>
      {toolbar}
      <Table>
        <TableHeader>
          {table.getHeaderGroups().map((headerGroup) => (
            <TableRow key={headerGroup.id} className={dataTableHeaderRowClass}>
              {headerGroup.headers.map((header) => (
                <TableHead
                  key={header.id}
                  className={cn(dataTableHeadClass, (header.column.columnDef.meta as any)?.headClassName)}
                >
                  {header.isPlaceholder ? null : flexRender(header.column.columnDef.header, header.getContext())}
                </TableHead>
              ))}
            </TableRow>
          ))}
        </TableHeader>
        <TableBody>
          {rows.map((row) => (
            <TableRow
              key={row.id}
              className={cn(dataTableRowClass, onRowClick && "cursor-pointer", "group")}
              onClick={() => onRowClick?.(row.original)}
            >
              {row.getVisibleCells().map((cell) => (
                <TableCell
                  key={cell.id}
                  className={cn(dataTableCellClass, (cell.column.columnDef.meta as any)?.cellClassName)}
                >
                  {flexRender(cell.column.columnDef.cell, cell.getContext())}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>

      {rows.length === 0 && (
        <div className="p-12 text-center font-body-sm text-body-sm text-on-surface-variant">{emptyMessage}</div>
      )}

      <DataTablePagination
        page={pageIndex + 1}
        totalPages={Math.max(1, table.getPageCount())}
        totalRecords={data.length}
        onPrevious={() => table.previousPage()}
        onNext={() => table.nextPage()}
      />
    </DataTableShell>
  );
}
