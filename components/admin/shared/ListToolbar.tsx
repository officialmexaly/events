"use client";

import { Search, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

/**
 * Shared toolbar for admin list pages: a search row (with an optional
 * `extras` slot for Filters popovers, sort selects, view-mode toggles,
 * Export buttons — whatever a given entity's list needs) plus a
 * row-selection bar that appears once any rows are selected. Designed to be
 * passed straight into `<DataTable toolbar={...} />`.
 */
export function ListToolbar({
  searchValue,
  onSearchChange,
  searchPlaceholder,
  extras,
  selectedCount = 0,
  onClearSelection,
  onDeleteSelected,
}: {
  searchValue: string;
  onSearchChange: (value: string) => void;
  searchPlaceholder: string;
  extras?: React.ReactNode;
  selectedCount?: number;
  onClearSelection?: () => void;
  onDeleteSelected?: () => void;
}) {
  return (
    <>
      <div className="flex flex-col gap-3 border-b border-slate-border p-4 sm:flex-row sm:items-center sm:justify-between">
        <label className="relative max-w-md flex-1">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-outline" />
          <Input
            value={searchValue}
            onChange={(event) => onSearchChange(event.target.value)}
            className="h-9 rounded-md border-slate-border bg-surface-container-low pl-9 shadow-none"
            placeholder={searchPlaceholder}
          />
        </label>
        {extras && <div className="flex flex-wrap items-center gap-2">{extras}</div>}
      </div>

      {selectedCount > 0 && onClearSelection && onDeleteSelected && (
        <div className="flex items-center justify-between border-b border-slate-border bg-surface-container-low px-4 py-2.5 font-body-sm text-body-sm text-on-background">
          <span>{selectedCount} selected</span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClearSelection}
              className="font-label-caps text-label-caps text-on-surface-variant hover:underline"
            >
              CLEAR SELECTION
            </button>
            <Button size="sm" variant="destructive" onClick={onDeleteSelected}>
              <Trash2 size={14} /> Delete
            </Button>
          </div>
        </div>
      )}
    </>
  );
}
