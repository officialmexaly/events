"use client";

import { Filter } from "lucide-react";

import { Button } from "@/components/ui/Button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/Popover";

export function FiltersPopover({
  activeCount = 0,
  onClear,
  children,
}: {
  activeCount?: number;
  onClear?: () => void;
  children: React.ReactNode;
}) {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button size="sm" variant="outline" className="border-slate-border text-on-background">
          <Filter size={14} />
          Filters
          {activeCount > 0 && (
            <span className="ml-1 flex size-4 items-center justify-center rounded-full bg-primary font-label-caps text-[10px] text-on-primary">
              {activeCount}
            </span>
          )}
        </Button>
      </PopoverTrigger>
      <PopoverContent
        align="start"
        className="w-80 rounded-xl border-slate-border/60 bg-surface-container-lowest/80 p-4 shadow-level-2 backdrop-blur-md backdrop-saturate-150"
      >
        <div className="flex items-center justify-between pb-3">
          <p className="font-headline-md text-headline-md text-on-background">Filters</p>
          {onClear && activeCount > 0 && (
            <button
              type="button"
              onClick={onClear}
              className="font-label-caps text-label-caps text-primary hover:underline"
            >
              CLEAR ALL
            </button>
          )}
        </div>
        <div className="flex flex-col gap-4">{children}</div>
      </PopoverContent>
    </Popover>
  );
}

export function FilterField({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="font-label-caps text-label-caps text-on-surface-variant">{label}</span>
      {children}
    </label>
  );
}
