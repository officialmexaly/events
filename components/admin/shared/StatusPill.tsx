import { cn } from "@/lib/utils";

export type StatusTone = "active" | "draft" | "cancelled" | "neutral";

const toneClasses: Record<StatusTone, string> = {
  active: "bg-status-active/10 text-status-active border-status-active/20",
  draft: "bg-status-draft/10 text-status-draft border-status-draft/20",
  cancelled: "bg-status-cancelled/10 text-status-cancelled border-status-cancelled/20",
  neutral: "bg-surface-container text-on-surface-variant border-outline-variant",
};

const STATUS_TONE_MAP: Record<string, StatusTone> = {
  published: "active",
  active: "active",
  paid: "active",
  "checked in": "active",
  "checked-in": "active",
  confirmed: "active",
  "on sale": "active",
  sent: "active",
  ready: "active",

  draft: "draft",
  pending: "draft",
  scheduled: "draft",
  registered: "draft",
  "not-checked-in": "draft",
  processing: "draft",

  cancelled: "cancelled",
  canceled: "cancelled",
  refunded: "cancelled",
  failed: "cancelled",
};

export function statusTone(status: string): StatusTone {
  return STATUS_TONE_MAP[status.toLowerCase()] ?? "neutral";
}

export function StatusPill({
  status,
  tone,
  className,
}: {
  status: string;
  tone?: StatusTone;
  className?: string;
}) {
  const resolvedTone = tone ?? statusTone(status);
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-table-header text-table-header capitalize",
        toneClasses[resolvedTone],
        className
      )}
    >
      <span className="size-1.5 rounded-full bg-current" />
      {status}
    </span>
  );
}
