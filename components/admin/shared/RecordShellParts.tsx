"use client";

import { useState } from "react";
import Link from "next/link";
import { Eye, Pencil, Plus, Save, Ticket, type LucideIcon, UserPlus } from "lucide-react";
import { useForm } from "@tanstack/react-form";
import { toast } from "sonner";
import { z } from "zod";

import type { AdminRecord } from "@/components/AdminProvider";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Checkbox } from "@/components/ui/Checkbox";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/Dialog";
import { Field, FieldError, FieldGroup, FieldLabel, FieldSeparator } from "@/components/ui/Field";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/Select";

/**
 * Shell building blocks shared by every admin record-edit page (EventEditForm
 * and the generic RecordEditForm). None of this operates on entity-specific
 * fields — it's all driven by generic AdminRecord/ActivityEntry shapes, plus
 * whatever props each caller passes in.
 */

// No real multi-user auth in this prototype — the signed-in user shown in
// the nav/sidebar is the only actor, so activity is attributed to them.
export const ACTOR = "Douglas";

export type Comment = { id: string; text: string; timestamp: number };

export type ActivityKind = "view" | "field" | "tier" | "save" | "assign";

export type ActivityEntry = {
  id: string;
  actor: string;
  action: string;
  kind: ActivityKind;
  timestamp: number;
};

export const ACTIVITY_ICON: Record<ActivityKind, LucideIcon> = {
  view: Eye,
  field: Pencil,
  tier: Ticket,
  save: Save,
  assign: UserPlus,
};

export const ACTIVITY_TONE_CLASS: Record<ActivityKind, string> = {
  view: "bg-slate-surface text-on-surface-variant",
  field: "bg-primary/10 text-primary",
  tier: "bg-secondary/10 text-secondary",
  save: "bg-status-active/10 text-status-active",
  assign: "bg-status-draft/10 text-status-draft",
};

export function initialsFrom(name: string) {
  const initials = name
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase() ?? "")
    .join("");
  return initials || "?";
}

/** Formats a real timestamp as relative time ("Just now", "5 min ago") for
 * recent moments, falling back to an absolute date/time further out. */
export function formatTimestamp(timestamp: number) {
  const diffMs = Date.now() - timestamp;
  const diffMin = Math.floor(diffMs / 60000);
  if (diffMin < 1) return "Just now";
  if (diffMin < 60) return `${diffMin} min ago`;
  const diffHours = Math.floor(diffMin / 60);
  if (diffHours < 24) return `${diffHours}h ago`;
  return new Date(timestamp).toLocaleString(undefined, {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

export function formatFieldValue(value: unknown) {
  if (value === undefined || value === null || value === "") return "(empty)";
  return String(value);
}

/** Diffs the fields named in `fieldLabels` between two record snapshots, so
 * Save can report exactly which fields changed and their before/after
 * values. Callers pass their own label map since the tracked fields differ
 * per entity (event fields vs. the generic record schema). */
export function diffFields(before: AdminRecord, after: AdminRecord, fieldLabels: Record<string, string>) {
  const changes: { field: string; from: string; to: string }[] = [];
  for (const key of Object.keys(fieldLabels)) {
    const beforeVal = before[key];
    const afterVal = after[key];
    if (beforeVal !== afterVal) {
      changes.push({ field: fieldLabels[key], from: formatFieldValue(beforeVal), to: formatFieldValue(afterVal) });
    }
  }
  return changes;
}

const MONTH_LABELS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const WEEKDAY_LABELS = ["", "Mon", "", "Wed", "", "Fri", ""];

type HeatmapDay = { date: Date; count: number };

/** Buckets an activity list into `weeks` columns of 7 days (Sun–Sat) ending
 * today, GitHub-contribution-graph style, so recent activity is visible at a
 * glance without fabricating a full year of mostly-empty cells. */
export function buildActivityWeeks(activity: ActivityEntry[], weeks: number) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const totalDays = weeks * 7;

  const countsByDay = new Map<string, number>();
  for (const entry of activity) {
    const day = new Date(entry.timestamp);
    day.setHours(0, 0, 0, 0);
    countsByDay.set(day.toISOString().slice(0, 10), (countsByDay.get(day.toISOString().slice(0, 10)) ?? 0) + 1);
  }

  const days: HeatmapDay[] = [];
  for (let i = totalDays - 1; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);
    days.push({ date, count: countsByDay.get(date.toISOString().slice(0, 10)) ?? 0 });
  }

  const leadingPad = days[0].date.getDay();
  const padded: (HeatmapDay | null)[] = [...Array<null>(leadingPad).fill(null), ...days];

  const weekCols: (HeatmapDay | null)[][] = [];
  for (let i = 0; i < padded.length; i += 7) {
    weekCols.push(padded.slice(i, i + 7));
  }
  return weekCols;
}

export function heatColor(count: number) {
  if (count === 0) return "bg-surface-container-high";
  if (count === 1) return "bg-primary/35";
  if (count === 2) return "bg-primary/65";
  return "bg-primary";
}

/** Precomputes one month label per week column (only where the month
 * changes from the previous column), kept outside the render map so the
 * running "last seen month" mutation never happens inside JSX construction. */
export function computeMonthLabels(weekCols: (HeatmapDay | null)[][]) {
  let lastMonth = -1;
  return weekCols.map((week) => {
    const firstDay = week.find((day): day is HeatmapDay => day !== null);
    if (firstDay && firstDay.date.getMonth() !== lastMonth) {
      lastMonth = firstDay.date.getMonth();
      return MONTH_LABELS[firstDay.date.getMonth()];
    }
    return "";
  });
}

export function ActivityHeatmap({ activity }: { activity: ActivityEntry[] }) {
  const weekCols = buildActivityWeeks(activity, 52);
  const monthLabels = computeMonthLabels(weekCols);

  return (
    <div className="mt-4 w-full">
      <div className="flex w-full gap-1">
        <div className="flex w-7 shrink-0 flex-col justify-between gap-1 pt-[18px]">
          {WEEKDAY_LABELS.map((label, index) => (
            <span key={index} className="block h-3 font-body-sm text-[10px] leading-3 text-outline">
              {label}
            </span>
          ))}
        </div>
        <div className="flex flex-1 gap-1">
          {weekCols.map((week, colIndex) => {
            const monthLabel = monthLabels[colIndex];
            return (
              <div key={colIndex} className="flex min-w-0 flex-1 flex-col gap-1">
                <span className="block h-[14px] truncate font-body-sm text-[10px] text-outline">{monthLabel}</span>
                {week.map((day, rowIndex) =>
                  day ? (
                    <span
                      key={rowIndex}
                      title={`${day.date.toLocaleDateString(undefined, { month: "short", day: "numeric" })}: ${day.count} ${day.count === 1 ? "event" : "events"}`}
                      className={`aspect-square w-full rounded-sm ${heatColor(day.count)}`}
                    />
                  ) : (
                    <span key={rowIndex} className="aspect-square w-full" />
                  )
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export function ConnectionGroup({
  icon: Icon,
  label,
  children,
}: {
  icon: LucideIcon;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="bg-surface-container-lowest p-3">
      <div className="flex items-center gap-1.5 px-2">
        <Icon size={13} className="text-outline" />
        <h4 className="font-label-caps text-label-caps text-outline">{label}</h4>
      </div>
      <div className="mt-1 flex flex-col">{children}</div>
    </div>
  );
}

export function ConnectionChip({
  label,
  count,
  onNavigate,
  onAdd,
}: {
  label: string;
  count: number;
  onNavigate: () => void;
  onAdd?: () => void;
}) {
  return (
    <div className="group flex items-center justify-between gap-1 rounded-md px-2 py-1.5 transition-colors hover:bg-surface-container-high/70">
      <button
        type="button"
        onClick={onNavigate}
        className="flex min-w-0 flex-1 items-center gap-2 text-left font-table-header text-table-header text-on-background transition-colors group-hover:text-primary"
      >
        <span className="truncate">{label}</span>
        {count > 0 && (
          <span className="flex h-4 min-w-4 shrink-0 items-center justify-center rounded-full bg-primary px-1 text-[10px] font-semibold text-on-primary">
            {count}
          </span>
        )}
      </button>
      {onAdd && (
        <button
          type="button"
          onClick={onAdd}
          aria-label={`Add ${label.toLowerCase()}`}
          className="flex size-6 shrink-0 items-center justify-center rounded-full text-on-surface-variant opacity-0 transition-opacity hover:text-primary group-hover:opacity-100"
        >
          <Plus size={13} />
        </button>
      )}
    </div>
  );
}

export function Timeline({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`flex flex-col gap-1 font-body-sm text-body-sm ${className}`}>{children}</div>;
}

export function EmptyState({ icon: Icon, message }: { icon: LucideIcon; message: string }) {
  return (
    <div className="mt-6 flex flex-col items-center gap-2 py-4 text-center">
      <span className="flex size-9 items-center justify-center rounded-full bg-surface-container-high text-on-surface-variant">
        <Icon size={16} />
      </span>
      <p className="font-body-sm text-body-sm text-on-surface-variant">{message}</p>
    </div>
  );
}

export function TimelineItem({
  children,
  isLast = false,
  icon: Icon,
  toneClassName,
}: {
  children: React.ReactNode;
  isLast?: boolean;
  icon: LucideIcon;
  toneClassName: string;
}) {
  return (
    <div className="group relative flex gap-3 rounded-md px-2 py-2.5 -mx-2 transition-colors hover:bg-slate-surface/60">
      {!isLast && <span className="absolute left-[13px] top-9 bottom-[-4px] w-px bg-slate-border" />}
      <span className={`relative z-10 flex size-6 shrink-0 items-center justify-center rounded-full ${toneClassName}`}>
        <Icon size={13} />
      </span>
      <div className="min-w-0 flex-1 pt-0.5">{children}</div>
    </div>
  );
}

export function SidebarActionRow({
  icon: Icon,
  label,
  onClick,
  active = false,
  bare = false,
}: {
  icon: LucideIcon;
  label: string;
  onClick: () => void;
  active?: boolean;
  bare?: boolean;
}) {
  const content = (
    <>
      <span className="flex items-center gap-2.5 text-on-background">
        <span className="flex size-6 shrink-0 items-center justify-center rounded-md bg-surface-container-high text-on-surface-variant">
          <Icon size={13} />
        </span>
        {label}
      </span>
      {!active && <Plus size={14} className="text-outline" />}
    </>
  );

  if (bare) {
    return (
      <button type="button" onClick={onClick} className="flex w-full items-center justify-between text-left">
        {content}
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      className="-mx-2 flex items-center justify-between rounded-lg px-2 py-2 text-left transition-colors hover:bg-surface-container-high/70"
    >
      {content}
    </button>
  );
}

export function NavIconButton({ href, label, icon: Icon }: { href?: string; label: string; icon: LucideIcon }) {
  if (!href) {
    return (
      <Button
        type="button"
        variant="ghost"
        size="icon"
        className="rounded-md text-on-surface-variant"
        title={label}
        disabled
      >
        <Icon size={16} />
      </Button>
    );
  }
  return (
    <Button
      variant="ghost"
      size="icon"
      className="rounded-md text-on-surface-variant hover:text-primary"
      title={label}
      asChild
    >
      <Link href={href} aria-label={label}>
        <Icon size={16} />
      </Link>
    </Button>
  );
}

export const assignSchema = z.object({
  assignTo: z.string().min(1, "Please enter at least one name"),
  assignGroup: z.string(),
  completeBy: z.string(),
  priority: z.string().min(1, "Please select a priority"),
  comment: z.string(),
});

/** Self-contained "Add to ToDo" assignment dialog, shared by every record
 * edit page. Seeds its fields from `assignees`/`actor` the moment it opens,
 * using the same render-time state-adjustment pattern already established
 * in this codebase (compare against a `wasOpen` ref instead of a useEffect)
 * so it stays clear of the react-hooks/set-state-in-effect lint rule. */
export function AssignDialog({
  open,
  onOpenChange,
  assignees,
  actor,
  onAssigned,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  assignees: string[];
  actor: string;
  onAssigned: (names: string[], summary: string) => void;
}) {
  const [wasOpen, setWasOpen] = useState(false);
  const [assignToMeChecked, setAssignToMeChecked] = useState(false);

  const assignForm = useForm({
    defaultValues: {
      assignTo: "",
      assignGroup: "",
      completeBy: "",
      priority: "Medium",
      comment: "",
    },
    validators: { onSubmit: assignSchema },
    onSubmit: async ({ value }) => {
      const names = value.assignTo
        .split(",")
        .map((name) => name.trim())
        .filter(Boolean);

      const details = [`assigned this to ${names.join(", ")}`];
      if (value.priority) details.push(`priority ${value.priority}`);
      if (value.completeBy) details.push(`due ${value.completeBy}`);

      onAssigned(names, details.join(" — "));
      onOpenChange(false);
      toast.success("Assignment saved");
    },
  });

  if (open && !wasOpen) {
    setWasOpen(true);
    setAssignToMeChecked(assignees.includes(actor));
    assignForm.setFieldValue("assignTo", assignees.join(", "));
  } else if (!open && wasOpen) {
    setWasOpen(false);
  }

  function toggleAssignToMe(checked: boolean) {
    setAssignToMeChecked(checked);
    assignForm.setFieldValue("assignTo", checked ? actor : "");
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Add to ToDo</DialogTitle>
        </DialogHeader>

        <FieldGroup>
          <Field orientation="horizontal">
            <Checkbox
              id="assign-to-me"
              checked={assignToMeChecked}
              onCheckedChange={(checked) => toggleAssignToMe(checked === true)}
            />
            <FieldLabel htmlFor="assign-to-me">Assign to me</FieldLabel>
          </Field>

          <assignForm.Field name="assignTo">
            {(field) => {
              const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid;
              return (
                <Field data-invalid={isInvalid}>
                  <FieldLabel htmlFor={field.name}>
                    Assign To <span className="text-status-cancelled">*</span>
                  </FieldLabel>
                  <Input
                    id={field.name}
                    value={field.state.value}
                    onChange={(e) => field.handleChange(e.target.value)}
                    onBlur={field.handleBlur}
                    disabled={assignToMeChecked}
                    placeholder="Comma-separated names"
                    aria-invalid={isInvalid}
                  />
                  {isInvalid && <FieldError errors={field.state.meta.errors} />}
                </Field>
              );
            }}
          </assignForm.Field>

          <assignForm.Field name="assignGroup">
            {(field) => (
              <Field>
                <FieldLabel htmlFor={field.name}>Assign To User Group</FieldLabel>
                <Input
                  id={field.name}
                  value={field.state.value}
                  onChange={(e) => field.handleChange(e.target.value)}
                  onBlur={field.handleBlur}
                />
              </Field>
            )}
          </assignForm.Field>

          <FieldSeparator />

          <div className="grid grid-cols-2 gap-4">
            <assignForm.Field name="completeBy">
              {(field) => (
                <Field>
                  <FieldLabel htmlFor={field.name}>Complete By</FieldLabel>
                  <Input
                    id={field.name}
                    type="date"
                    value={field.state.value}
                    onChange={(e) => field.handleChange(e.target.value)}
                    onBlur={field.handleBlur}
                  />
                </Field>
              )}
            </assignForm.Field>

            <assignForm.Field name="priority">
              {(field) => (
                <Field>
                  <FieldLabel htmlFor={field.name}>Priority</FieldLabel>
                  <Select value={field.state.value} onValueChange={field.handleChange}>
                    <SelectTrigger id={field.name}>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Low">Low</SelectItem>
                      <SelectItem value="Medium">Medium</SelectItem>
                      <SelectItem value="High">High</SelectItem>
                    </SelectContent>
                  </Select>
                </Field>
              )}
            </assignForm.Field>
          </div>

          <FieldSeparator />

          <assignForm.Field name="comment">
            {(field) => (
              <Field>
                <FieldLabel htmlFor={field.name}>Comment</FieldLabel>
                <textarea
                  id={field.name}
                  value={field.state.value}
                  onChange={(e) => field.handleChange(e.target.value)}
                  onBlur={field.handleBlur}
                  rows={4}
                  className="resize-none rounded-md border border-slate-border bg-surface-container-lowest px-3 py-2 font-body-sm text-body-sm text-on-background"
                  placeholder="Add a note for the assignee…"
                />
              </Field>
            )}
          </assignForm.Field>
        </FieldGroup>

        <DialogFooter>
          <Button
            type="button"
            onClick={() => void assignForm.handleSubmit()}
            className="bg-primary text-on-primary hover:bg-primary-container"
          >
            Add
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
