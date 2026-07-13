import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";

/** Shared visual chrome for Gatherly Studio data tables: rounded surface
 * container, sticky/tonal header row, and a faint teal row-hover tint. */
export function DataTableShell({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-xl border border-slate-border/60 bg-surface-container-lowest/80 shadow-level-1 backdrop-blur-md backdrop-saturate-150",
        className
      )}
    >
      {children}
    </div>
  );
}

/** Apply to a <TableHeader>/<tr> to get the sticky tonal header treatment. */
export const dataTableHeaderRowClass =
  "bg-slate-surface border-b border-slate-border hover:bg-slate-surface";

/** Apply to a <TableHead> for the design system's 12px semi-bold header style. */
export const dataTableHeadClass =
  "h-auto py-table-cell-y px-table-cell-x font-table-header text-table-header text-on-surface-variant";

/** Apply to a <TableRow> in the body for the faint teal hover tint + cell padding. */
export const dataTableRowClass =
  "border-b border-slate-border last:border-0 transition-colors hover:bg-[#00A99D]/5";

/** Apply to a <TableCell> for consistent dense cell padding. */
export const dataTableCellClass = "py-table-cell-y px-table-cell-x align-middle";

export function DataTablePagination({
  page,
  totalPages,
  totalRecords,
  onPrevious,
  onNext,
}: {
  page: number;
  totalPages: number;
  totalRecords: number;
  onPrevious: () => void;
  onNext: () => void;
}) {
  return (
    <div className="flex items-center justify-between border-t border-slate-border px-table-cell-x py-3 font-body-sm text-body-sm text-on-surface-variant">
      <span>{totalRecords} records</span>
      <div className="flex items-center gap-2">
        <Button size="sm" variant="outline" disabled={page === 1} onClick={onPrevious}>
          Previous
        </Button>
        <span className="px-2 font-table-header text-table-header text-on-background">
          Page {page} of {totalPages}
        </span>
        <Button size="sm" variant="outline" disabled={page === totalPages} onClick={onNext}>
          Next
        </Button>
      </div>
    </div>
  );
}
