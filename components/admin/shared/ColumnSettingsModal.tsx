"use client";

import { Button } from "@/components/ui/Button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/Dialog";

export type ColumnOption = {
  key: string;
  label: string;
  pinned?: boolean;
};

export function ColumnSettingsModal({
  open,
  onOpenChange,
  columns,
  visible,
  onToggle,
  onReset,
  title = "Configure columns",
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  columns: ColumnOption[];
  visible: Record<string, boolean>;
  onToggle: (key: string) => void;
  onReset: () => void;
  title?: string;
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg rounded-xl border-slate-border/60 bg-surface-container-lowest/80 font-body-md backdrop-blur-md backdrop-saturate-150">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <DialogTitle className="font-headline-md text-headline-md text-on-background">
              {title}
            </DialogTitle>
            <button
              type="button"
              onClick={onReset}
              className="font-label-caps text-label-caps text-primary hover:underline"
            >
              RESET FIELDS
            </button>
          </div>
        </DialogHeader>
        <div className="grid max-h-80 grid-cols-2 gap-x-4 gap-y-3 overflow-y-auto py-2">
          {columns.map((column) => (
            <label
              key={column.key}
              className="flex items-center gap-2 font-body-sm text-body-sm text-on-background"
            >
              <input
                type="checkbox"
                className="size-4 rounded border-slate-border text-primary focus:ring-primary"
                checked={column.pinned ? true : !!visible[column.key]}
                disabled={column.pinned}
                onChange={() => onToggle(column.key)}
              />
              {column.label}
              {column.pinned && (
                <span className="font-label-caps text-[10px] text-outline">PINNED</span>
              )}
            </label>
          ))}
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={() => onOpenChange(false)}>Save</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
