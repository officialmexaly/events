"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { useForm } from "@tanstack/react-form";
import { toast } from "sonner";
import { z } from "zod";
import {
  ArrowLeft,
  Bell,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  CircleDollarSign as CurrencyIcon,
  Clipboard,
  Copy,
  Eye,
  FilePlus,
  Heart,
  Info,
  Mail,
  Menu,
  MessageSquare,
  MoreHorizontal,
  Paperclip,
  Pencil,
  Printer,
  Redo2,
  RefreshCw,
  Save,
  Send,
  Share2,
  SlidersHorizontal,
  Tag as TagIcon,
  Target,
  Trash2,
  Undo2,
  UserPlus,
  UserRound,
  X,
} from "lucide-react";

import { useAdminData, type AdminEntity, type AdminRecord } from "@/components/AdminProvider";
import { entityConnections, entityMeta } from "@/components/adminConfig";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/Tabs";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from "@/components/ui/DropdownMenu";
import { Field, FieldError, FieldGroup, FieldLabel, FieldSet } from "@/components/ui/Field";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/Select";
import { StatusPill } from "@/components/admin/shared/StatusPill";
import { StatCard } from "@/components/admin/shared/StatCard";
import {
  ACTIVITY_ICON,
  ACTIVITY_TONE_CLASS,
  ACTOR,
  ActivityHeatmap,
  AssignDialog,
  ConnectionChip,
  ConnectionGroup,
  EmptyState,
  NavIconButton,
  SidebarActionRow,
  Timeline,
  TimelineItem,
  diffFields,
  formatTimestamp,
  initialsFrom,
  type ActivityEntry,
  type Comment,
} from "@/components/admin/shared/RecordShellParts";

type RecordEditFormProps = {
  record: AdminRecord;
  entity: AdminEntity;
  onSave: (patch: Partial<AdminRecord>) => void;
  onDelete: () => void;
  backHref: string;
  prevHref?: string;
  nextHref?: string;
};

const FIELD_LABELS: Record<string, string> = {
  name: "Name",
  status: "Status",
  subtitle: "Summary",
  value: "Value",
  description: "Description",
  owner: "Owner",
  visibility: "Visibility",
  email: "Notification email",
  tags: "Tags",
};

const recordSchema = z.object({
  name: z.string().min(1, "Name is required"),
  status: z.string().min(1, "Please select a status"),
  subtitle: z.string(),
  value: z.string(),
  description: z.string(),
  owner: z.string(),
  visibility: z.string(),
  email: z.string(),
  tags: z.string(),
});

function defaultRecordValues(record: AdminRecord) {
  return {
    name: record.name,
    status: record.status,
    subtitle: record.subtitle,
    value: record.value,
    description: String(record.description ?? ""),
    owner: String(record.owner ?? "Studio Nine"),
    visibility: String(record.visibility ?? "Internal"),
    email: String(record.email ?? ""),
    tags: String(record.tags ?? ""),
  };
}

export function RecordEditForm({ record, entity, onSave, onDelete, backHref, prevHref, nextHref }: RecordEditFormProps) {
  const router = useRouter();
  const { records, createRecord } = useAdminData();
  const meta = entityMeta[entity];
  const connections = entityConnections[entity] ?? [];
  const recordHref = `${backHref}/${record.id}`;

  const [draft, setDraft] = useState(record);
  const [lastSaved, setLastSaved] = useState(record);
  const [comments, setComments] = useState<Comment[]>([]);
  const [commentDraft, setCommentDraft] = useState("");
  const [activity, setActivity] = useState<ActivityEntry[]>([]);
  const [activeTab, setActiveTab] = useState("details");
  const [showRecordHealth, setShowRecordHealth] = useState(true);
  const [attachments, setAttachments] = useState<string[]>([]);
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(0);
  const [following, setFollowing] = useState(false);
  const [assignees, setAssignees] = useState<string[]>([]);
  const [assignDialogOpen, setAssignDialogOpen] = useState(false);
  const [editingTitle, setEditingTitle] = useState(false);
  const [titleBeforeEdit, setTitleBeforeEdit] = useState("");
  const [activityOpen, setActivityOpen] = useState(true);
  const [connectionsOpen, setConnectionsOpen] = useState(true);
  const nameInputRef = useRef<HTMLInputElement>(null);
  const attachmentInputRef = useRef<HTMLInputElement>(null);
  const titleInputRef = useRef<HTMLInputElement>(null);
  const commentsSectionRef = useRef<HTMLDivElement>(null);
  const activitySectionRef = useRef<HTMLDivElement>(null);
  const tagList = String(draft.tags ?? "")
    .split(",")
    .map((tag) => tag.trim())
    .filter(Boolean);
  const isDirty = JSON.stringify(draft) !== JSON.stringify(lastSaved);

  const form = useForm({
    defaultValues: defaultRecordValues(draft),
    validators: { onSubmit: recordSchema },
    // saveAll() reads validated values straight from form.state.values after
    // handleSubmit() resolves — that store updates synchronously as part of
    // the submit flow, whereas setDraft here would only land on the *next*
    // render, too late for saveAll's own synchronous read of `draft`.
    onSubmit: async () => {},
  });

  function handleAssigned(names: string[], summary: string) {
    setAssignees(names);
    const now = Date.now();
    setActivity((current) => [
      ...current,
      { id: `assign-${now}`, actor: ACTOR, kind: "assign", action: summary, timestamp: now },
    ]);
  }

  useEffect(() => {
    // Keep the Details tab's Name field in sync when the title is edited
    // inline in the header (two entry points for the same value) —
    // tanstack-form seeds its field state once on mount, so it won't
    // otherwise pick up header-driven edits.
    form.setFieldValue("name", draft.name);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- form is a stable instance; only draft.name should resync it
  }, [draft.name]);

  useEffect(() => {
    // Client-only: seed the "viewed" activity entry with the real time the
    // page was opened. Can't do this in a useState initializer since
    // Date.now() would differ between the server render and client
    // hydration, causing a timestamp mismatch.
    // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time real-clock read, not derivable at render time
    setActivity([
      { id: "viewed", actor: ACTOR, kind: "view", action: `viewed this ${meta.singular}`, timestamp: Date.now() },
    ]);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- run once on mount only
  }, []);

  function setField<K extends keyof AdminRecord>(field: K, value: AdminRecord[K]) {
    setDraft((current) => ({ ...current, [field]: value }));
  }

  async function saveAll() {
    await form.handleSubmit();

    if (!form.state.isValid) {
      toast.error("Please fix the highlighted fields before saving.");
      return;
    }

    const nextRecord = { ...draft, ...form.state.values };
    onSave(nextRecord);

    const now = Date.now();
    const newEntries: ActivityEntry[] = [];

    diffFields(lastSaved, nextRecord, FIELD_LABELS).forEach((change, index) => {
      newEntries.push({
        id: `field-${now}-${index}`,
        actor: ACTOR,
        kind: "field",
        action: `changed ${change.field} from "${change.from}" to "${change.to}"`,
        timestamp: now,
      });
    });

    if (newEntries.length === 0) {
      newEntries.push({ id: `save-${now}`, actor: ACTOR, kind: "save", action: "saved with no changes", timestamp: now });
    }

    setActivity((current) => [...current, ...newEntries]);
    setDraft(nextRecord);
    setLastSaved(nextRecord);
    toast.success(`${meta.singular} saved`);
  }

  function duplicateRecord() {
    const { id: _id, updated: _updated, ...payload } = draft;
    const newId = createRecord(entity, { ...payload, name: `${draft.name} (copy)` });
    router.push(`${backHref}/${newId}`);
  }

  function copyLink() {
    void navigator.clipboard.writeText(`${window.location.origin}${recordHref}`);
  }

  function addTag() {
    const nextTag = window.prompt("Add tag");
    if (!nextTag || !nextTag.trim()) return;
    setField("tags", [...tagList, nextTag.trim()].join(","));
  }

  function removeTag(tag: string) {
    setField("tags", tagList.filter((existing) => existing !== tag).join(","));
  }

  function addAttachments(files: FileList | null) {
    if (!files || files.length === 0) return;
    setAttachments((current) => [...current, ...Array.from(files).map((file) => file.name)]);
  }

  function removeAttachment(name: string) {
    setAttachments((current) => current.filter((existing) => existing !== name));
  }

  function toggleLike() {
    setLiked((value) => !value);
    setLikeCount((count) => count + (liked ? -1 : 1));
  }

  function openAssignDialog() {
    setAssignDialogOpen(true);
  }

  function emailAbout() {
    const subject = encodeURIComponent(draft.name);
    const body = encodeURIComponent(`${window.location.origin}${recordHref}`);
    window.location.href = `mailto:?subject=${subject}&body=${body}`;
  }

  function jumpToField() {
    setActiveTab("details");
    requestAnimationFrame(() => nameInputRef.current?.focus());
  }

  function scrollToComments() {
    commentsSectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function scrollToActivity() {
    activitySectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function startEditingTitle() {
    setTitleBeforeEdit(draft.name);
    setEditingTitle(true);
    requestAnimationFrame(() => titleInputRef.current?.focus());
  }

  function commitTitleEdit() {
    setEditingTitle(false);
  }

  function cancelTitleEdit() {
    setField("name", titleBeforeEdit);
    setEditingTitle(false);
  }

  function reloadRecord() {
    setDraft(record);
  }

  function createNewRecord() {
    router.push(`${backHref}/new`);
  }

  function postComment() {
    const text = commentDraft.trim();
    if (!text) return;
    setComments((current) => [...current, { id: `comment-${Date.now()}`, text, timestamp: Date.now() }]);
    setCommentDraft("");
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col justify-between gap-4 rounded-xl bg-surface-container-lowest/80 p-4 shadow-level-2 backdrop-blur-md backdrop-saturate-150 sm:flex-row sm:items-center">
        <div className="flex items-center gap-3">
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="group rounded-md text-on-surface-variant hover:text-primary"
            aria-label={showRecordHealth ? "Collapse record health panel" : "Expand record health panel"}
            title={showRecordHealth ? "Collapse record health panel" : "Expand record health panel"}
            aria-pressed={showRecordHealth}
            onClick={() => setShowRecordHealth((value) => !value)}
          >
            <span className="relative flex size-[18px] items-center justify-center">
              <Menu size={18} className="transition-opacity group-hover:opacity-0" />
              {showRecordHealth ? (
                <ChevronsLeft size={18} className="absolute opacity-0 transition-opacity group-hover:opacity-100" />
              ) : (
                <ChevronsRight size={18} className="absolute opacity-0 transition-opacity group-hover:opacity-100" />
              )}
            </span>
          </Button>

          {editingTitle ? (
            <Input
              ref={titleInputRef}
              value={draft.name}
              onChange={(e) => setField("name", e.target.value)}
              onBlur={commitTitleEdit}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  commitTitleEdit();
                }
                if (e.key === "Escape") {
                  e.preventDefault();
                  cancelTitleEdit();
                }
              }}
              className="h-auto max-w-xs border-none bg-transparent px-0 font-serif-display text-headline-lg font-semibold text-on-background shadow-none focus-visible:ring-0"
            />
          ) : (
            <button type="button" onClick={startEditingTitle} className="group flex items-center gap-2 text-left">
              <h1 className="font-serif-display font-headline-lg text-headline-lg text-on-background transition-colors group-hover:text-primary">
                {draft.name}
              </h1>
              <Pencil size={13} className="text-outline opacity-0 transition-opacity group-hover:opacity-100" />
            </button>
          )}

          <StatusPill status={draft.status} />
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          <Button type="button" variant="outline" size="sm" className="gap-1.5 rounded-md" asChild>
            <Link href={backHref}>
              <ArrowLeft size={14} /> Back
            </Link>
          </Button>

          <NavIconButton href={prevHref} label="Previous Document" icon={ChevronLeft} />
          <NavIconButton href={nextHref} label="Next Document" icon={ChevronRight} />

          <span className="mx-1 h-5 w-px bg-slate-border" aria-hidden="true" />

          <DropdownMenu modal={false}>
            <DropdownMenuTrigger asChild>
              <Button type="button" variant="outline" size="sm" className="gap-1 rounded-md">
                Manage <ChevronDown size={14} />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={duplicateRecord} className="gap-2">
                <Copy size={14} /> Duplicate {meta.singular}
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                onClick={onDelete}
                className="gap-2 text-status-cancelled focus:bg-status-cancelled/10 focus:text-status-cancelled"
              >
                <Trash2 size={14} /> Delete {meta.singular}
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="rounded-md text-on-surface-variant hover:text-primary"
            title="Print"
            onClick={() => window.print()}
          >
            <Printer size={16} />
          </Button>

          <DropdownMenu modal={false}>
            <DropdownMenuTrigger asChild>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="rounded-md text-on-surface-variant hover:text-primary"
                aria-label="More actions"
              >
                <MoreHorizontal size={16} />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="min-w-[13rem]">
              <DropdownMenuItem onClick={() => window.print()} className="gap-2">
                <Printer size={14} /> Print
              </DropdownMenuItem>
              <DropdownMenuItem onClick={emailAbout} className="gap-2">
                <Mail size={14} /> Email
                <DropdownMenuShortcut>Ctrl+E</DropdownMenuShortcut>
              </DropdownMenuItem>
              <DropdownMenuItem onClick={jumpToField} className="gap-2">
                <Target size={14} /> Jump to field
                <DropdownMenuShortcut>Ctrl+J</DropdownMenuShortcut>
              </DropdownMenuItem>
              <DropdownMenuItem onClick={duplicateRecord} className="gap-2">
                <Copy size={14} /> Duplicate
                <DropdownMenuShortcut>⇧+D</DropdownMenuShortcut>
              </DropdownMenuItem>
              <DropdownMenuItem onClick={copyLink} className="gap-2">
                <Clipboard size={14} /> Copy to Clipboard
              </DropdownMenuItem>
              <DropdownMenuItem onClick={startEditingTitle} className="gap-2">
                <Pencil size={14} /> Rename
              </DropdownMenuItem>
              <DropdownMenuItem onClick={reloadRecord} className="gap-2">
                <RefreshCw size={14} /> Reload
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={onDelete}
                className="gap-2 text-status-cancelled focus:bg-status-cancelled/10 focus:text-status-cancelled"
              >
                <Trash2 size={14} /> Delete
                <DropdownMenuShortcut>⇧+Ctrl+D</DropdownMenuShortcut>
              </DropdownMenuItem>
              <DropdownMenuItem disabled className="gap-2">
                <Bell size={14} /> Remind Me
                <DropdownMenuShortcut>⇧+R</DropdownMenuShortcut>
              </DropdownMenuItem>
              <DropdownMenuItem disabled className="gap-2">
                <Undo2 size={14} /> Undo
                <DropdownMenuShortcut>Ctrl+Z</DropdownMenuShortcut>
              </DropdownMenuItem>
              <DropdownMenuItem disabled className="gap-2">
                <Redo2 size={14} /> Redo
                <DropdownMenuShortcut>Ctrl+Y</DropdownMenuShortcut>
              </DropdownMenuItem>
              <DropdownMenuItem disabled className="gap-2">
                <SlidersHorizontal size={14} /> Customize
              </DropdownMenuItem>
              <DropdownMenuItem onClick={createNewRecord} className="gap-2">
                <FilePlus size={14} /> New {meta.singular}
                <DropdownMenuShortcut>Ctrl+B</DropdownMenuShortcut>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <span className="mx-1 h-5 w-px bg-slate-border" aria-hidden="true" />

          <Button
            type="button"
            size="sm"
            onClick={() => void saveAll()}
            className="relative gap-1.5 rounded-md bg-primary text-on-primary hover:bg-primary-container"
          >
            <Save size={14} /> Save
            {isDirty && (
              <span className="absolute -right-1 -top-1 size-2 rounded-full bg-status-draft ring-2 ring-surface-container-lowest" />
            )}
          </Button>
        </div>
      </div>

      <div className={`grid gap-6 ${showRecordHealth ? "lg:grid-cols-[300px_1fr]" : "lg:grid-cols-1"}`}>
        <AnimatePresence mode="popLayout">
          {showRecordHealth && (
            <motion.aside
              key="record-health"
              layout
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.18, ease: "easeOut" }}
              className="h-fit rounded-xl bg-surface-container p-4 shadow-level-2"
            >
              <div className="flex aspect-square w-full items-center justify-center rounded-lg bg-gradient-to-br from-surface-container-high to-surface-container-highest ring-1 ring-slate-border">
                <span className="font-serif-display text-5xl font-semibold text-on-surface-variant/40">
                  {initialsFrom(draft.name)}
                </span>
              </div>

              <div className="mt-4 flex flex-col gap-0.5 font-body-sm text-body-sm">
                <SidebarActionRow
                  icon={UserPlus}
                  label={assignees.length > 0 ? `Assigned to ${assignees.join(", ")}` : "Assigned To"}
                  onClick={openAssignDialog}
                  active={assignees.length > 0}
                />

                <div className="group -mx-2 rounded-lg px-2 py-2 transition-colors hover:bg-surface-container-high/70">
                  <SidebarActionRow
                    icon={Paperclip}
                    label={`Attachments${attachments.length > 0 ? ` (${attachments.length})` : ""}`}
                    onClick={() => attachmentInputRef.current?.click()}
                    bare
                  />
                  <input
                    ref={attachmentInputRef}
                    type="file"
                    multiple
                    className="hidden"
                    onChange={(e) => addAttachments(e.target.files)}
                  />
                  {attachments.length > 0 && (
                    <ul className="mt-2 flex flex-col gap-1 pl-6">
                      {attachments.map((name) => (
                        <li
                          key={name}
                          className="flex items-center justify-between gap-2 font-body-sm text-body-sm text-on-surface-variant"
                        >
                          <span className="truncate">{name}</span>
                          <button
                            type="button"
                            onClick={() => removeAttachment(name)}
                            aria-label={`Remove ${name}`}
                            className="text-outline transition-colors hover:text-status-cancelled"
                          >
                            <X size={13} />
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <div className="group -mx-2 rounded-lg px-2 py-2 transition-colors hover:bg-surface-container-high/70">
                  <SidebarActionRow icon={TagIcon} label="Tags" onClick={addTag} bare />
                  {tagList.length > 0 && (
                    <div className="mt-2 flex flex-wrap gap-1.5 pl-6">
                      {tagList.map((tag) => (
                        <span
                          key={tag}
                          className="flex items-center gap-1 rounded-full border border-slate-border bg-surface-container-lowest px-2 py-0.5 font-body-sm text-body-sm text-on-background"
                        >
                          {tag}
                          <button
                            type="button"
                            onClick={() => removeTag(tag)}
                            aria-label={`Remove tag ${tag}`}
                            className="text-outline transition-colors hover:text-status-cancelled"
                          >
                            <X size={11} />
                          </button>
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <SidebarActionRow icon={Share2} label="Share" onClick={copyLink} />
              </div>

              <div className="mt-3 flex items-center justify-between border-t border-slate-border pt-3 font-body-sm text-body-sm text-on-surface-variant">
                <div className="flex items-center gap-4">
                  <button
                    type="button"
                    onClick={toggleLike}
                    className="flex items-center gap-1.5 transition-colors hover:text-status-cancelled"
                  >
                    <Heart size={15} className={liked ? "fill-status-cancelled text-status-cancelled" : ""} />
                    {likeCount}
                  </button>
                  <span className="flex items-center gap-1.5">
                    <MessageSquare size={15} />
                    {comments.length}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setFollowing((value) => !value)}
                  className={`rounded-full border px-3 py-1 font-table-header text-table-header transition-colors ${
                    following
                      ? "border-primary bg-primary/10 text-primary"
                      : "border-slate-border text-on-surface-variant hover:border-primary hover:text-primary"
                  }`}
                >
                  {following ? "FOLLOWING" : "FOLLOW"}
                </button>
              </div>

              <div className="mt-3 flex flex-col gap-0.5 font-body-sm text-body-sm text-outline">
                <p>You last edited this · {draft.updated}</p>
                <p>You created this · Prototype data seed</p>
              </div>
            </motion.aside>
          )}
        </AnimatePresence>

        <motion.div layout className="rounded-xl bg-surface-container-lowest shadow-level-3">
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="w-full justify-start rounded-none border-b border-slate-border bg-transparent p-0">
              <TabsTrigger
                value="dashboard"
                className="relative rounded-none border-none px-4 py-3 font-table-header text-table-header text-on-surface-variant shadow-none data-[state=active]:bg-transparent data-[state=active]:text-primary"
              >
                Dashboard
                {activeTab === "dashboard" && (
                  <motion.span
                    layoutId="record-edit-tab-underline"
                    className="absolute inset-x-0 bottom-0 h-0.5 rounded-full bg-primary"
                    transition={{ type: "spring", stiffness: 480, damping: 38 }}
                  />
                )}
              </TabsTrigger>
              <TabsTrigger
                value="details"
                className="relative rounded-none border-none px-4 py-3 font-table-header text-table-header text-on-surface-variant shadow-none data-[state=active]:bg-transparent data-[state=active]:text-primary"
              >
                Details
                {activeTab === "details" && (
                  <motion.span
                    layoutId="record-edit-tab-underline"
                    className="absolute inset-x-0 bottom-0 h-0.5 rounded-full bg-primary"
                    transition={{ type: "spring", stiffness: 480, damping: 38 }}
                  />
                )}
              </TabsTrigger>
              <TabsTrigger
                value="settings"
                className="relative rounded-none border-none px-4 py-3 font-table-header text-table-header text-on-surface-variant shadow-none data-[state=active]:bg-transparent data-[state=active]:text-primary"
              >
                Settings
                {activeTab === "settings" && (
                  <motion.span
                    layoutId="record-edit-tab-underline"
                    className="absolute inset-x-0 bottom-0 h-0.5 rounded-full bg-primary"
                    transition={{ type: "spring", stiffness: 480, damping: 38 }}
                  />
                )}
              </TabsTrigger>
            </TabsList>

            <TabsContent value="dashboard" className="p-6">
              <div className="flex flex-col gap-6">
                <section>
                  <h2 className="font-headline-md text-headline-md text-on-background">Overview</h2>
                  <div className="mt-4 grid grid-cols-2 gap-4">
                    <StatCard label="STATUS" icon={Info} value={draft.status} />
                    <StatCard label="VALUE" icon={CurrencyIcon} value={draft.value} />
                    <StatCard label="OWNER" icon={UserRound} value={String(draft.owner ?? "Studio Nine")} />
                    <StatCard label="VISIBILITY" icon={Eye} value={String(draft.visibility ?? "Internal")} />
                  </div>
                </section>

                <section className="border-t border-slate-border pt-6">
                  <button
                    type="button"
                    onClick={() => setActivityOpen((value) => !value)}
                    className="flex items-center gap-2 font-headline-md text-headline-md text-on-background"
                  >
                    Activity
                    <ChevronDown
                      size={16}
                      className={`text-outline transition-transform ${activityOpen ? "rotate-180" : ""}`}
                    />
                  </button>
                  {activityOpen && (
                    <>
                      <ActivityHeatmap activity={activity} />
                      <p className="mt-3 font-body-sm text-body-sm text-on-surface-variant">
                        Based on this {meta.singular}&apos;s recorded activity. See the{" "}
                        <button
                          type="button"
                          onClick={scrollToActivity}
                          className="text-primary underline-offset-2 hover:underline"
                        >
                          Activity timeline
                        </button>{" "}
                        for details.
                      </p>
                    </>
                  )}
                </section>

                {connections.length > 0 && (
                  <section className="border-t border-slate-border pt-6">
                    <button
                      type="button"
                      onClick={() => setConnectionsOpen((value) => !value)}
                      className="flex items-center gap-2 font-headline-md text-headline-md text-on-background"
                    >
                      Connections
                      <ChevronDown
                        size={16}
                        className={`text-outline transition-transform ${connectionsOpen ? "rotate-180" : ""}`}
                      />
                    </button>
                    {connectionsOpen && (
                      <div
                        className={`mt-4 grid gap-px overflow-hidden rounded-lg border border-slate-border bg-slate-border ${
                          connections.length === 2
                            ? "grid-cols-1 sm:grid-cols-2"
                            : connections.length >= 3
                              ? "grid-cols-1 lg:grid-cols-3"
                              : "grid-cols-1"
                        }`}
                      >
                        {connections.map((spec) => {
                          if (spec.mode === "list") {
                            const count = records[spec.targetEntity].filter((target) =>
                              spec.match(draft, target)
                            ).length;
                            return (
                              <ConnectionGroup key={spec.label} icon={spec.icon} label={spec.label}>
                                <ConnectionChip
                                  label={spec.label}
                                  count={count}
                                  onNavigate={() =>
                                    router.push(
                                      `/admin/${spec.targetEntity}?${spec.queryParam}=${encodeURIComponent(spec.query(draft))}`
                                    )
                                  }
                                  onAdd={() => router.push(`/admin/${spec.targetEntity}/new`)}
                                />
                              </ConnectionGroup>
                            );
                          }

                          const found = spec.find(draft, records[spec.targetEntity]);
                          return (
                            <ConnectionGroup key={spec.label} icon={spec.icon} label={spec.label}>
                              {found ? (
                                <ConnectionChip
                                  label={found.name}
                                  count={0}
                                  onNavigate={() => router.push(`/admin/${spec.targetEntity}/${found.id}`)}
                                />
                              ) : (
                                <p className="px-2 py-1.5 font-body-sm text-body-sm text-on-surface-variant">
                                  {spec.emptyMessage}
                                </p>
                              )}
                            </ConnectionGroup>
                          );
                        })}
                      </div>
                    )}
                  </section>
                )}
              </div>
            </TabsContent>

            <TabsContent value="details" className="p-6">
              <FieldGroup>
                <FieldSet className="rounded-xl border border-slate-border/60 bg-surface-container-lowest/80 p-5 shadow-level-1">
                  <h2 className="font-headline-md text-headline-md text-on-background">Core information</h2>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <form.Field name="name">
                      {(field) => {
                        const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid;
                        return (
                          <Field data-invalid={isInvalid}>
                            <FieldLabel htmlFor={field.name}>Name</FieldLabel>
                            <Input
                              id={field.name}
                              ref={nameInputRef}
                              value={field.state.value}
                              onChange={(e) => field.handleChange(e.target.value)}
                              onBlur={field.handleBlur}
                              aria-invalid={isInvalid}
                            />
                            {isInvalid && <FieldError errors={field.state.meta.errors} />}
                          </Field>
                        );
                      }}
                    </form.Field>

                    <form.Field name="status">
                      {(field) => {
                        const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid;
                        return (
                          <Field data-invalid={isInvalid}>
                            <FieldLabel htmlFor={field.name}>Status</FieldLabel>
                            <Select value={field.state.value} onValueChange={field.handleChange}>
                              <SelectTrigger id={field.name} aria-invalid={isInvalid}>
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="Draft">Draft</SelectItem>
                                <SelectItem value="Active">Active</SelectItem>
                                <SelectItem value="Published">Published</SelectItem>
                                <SelectItem value="Paid">Paid</SelectItem>
                                <SelectItem value="Pending">Pending</SelectItem>
                                <SelectItem value="Archived">Archived</SelectItem>
                              </SelectContent>
                            </Select>
                            {isInvalid && <FieldError errors={field.state.meta.errors} />}
                          </Field>
                        );
                      }}
                    </form.Field>

                    <form.Field name="subtitle">
                      {(field) => (
                        <Field className="sm:col-span-2">
                          <FieldLabel htmlFor={field.name}>Summary</FieldLabel>
                          <Input
                            id={field.name}
                            value={field.state.value}
                            onChange={(e) => field.handleChange(e.target.value)}
                            onBlur={field.handleBlur}
                          />
                        </Field>
                      )}
                    </form.Field>

                    <form.Field name="value">
                      {(field) => (
                        <Field>
                          <FieldLabel htmlFor={field.name}>Value</FieldLabel>
                          <Input
                            id={field.name}
                            value={field.state.value}
                            onChange={(e) => field.handleChange(e.target.value)}
                            onBlur={field.handleBlur}
                          />
                        </Field>
                      )}
                    </form.Field>

                    <Field>
                      <FieldLabel htmlFor="internal-reference">Internal reference</FieldLabel>
                      <Input id="internal-reference" value={record.id} disabled />
                    </Field>

                    <form.Field name="description">
                      {(field) => (
                        <Field className="sm:col-span-2">
                          <FieldLabel htmlFor={field.name}>Description</FieldLabel>
                          <textarea
                            id={field.name}
                            value={field.state.value}
                            onChange={(e) => field.handleChange(e.target.value)}
                            onBlur={field.handleBlur}
                            rows={5}
                            className="resize-none rounded-md border border-slate-border bg-surface-container-lowest px-3 py-2 font-body-sm text-body-sm text-on-background"
                            placeholder={`Add a note about this ${meta.singular}`}
                          />
                        </Field>
                      )}
                    </form.Field>
                  </div>
                </FieldSet>
              </FieldGroup>
            </TabsContent>

            <TabsContent value="settings" className="p-6">
              <FieldGroup>
                <FieldSet className="rounded-xl border border-slate-border/60 bg-surface-container-lowest/80 p-5 shadow-level-1">
                  <h2 className="font-headline-md text-headline-md text-on-background">Operational settings</h2>
                  <p className="-mt-3 font-body-sm text-body-sm text-on-surface-variant">
                    Fine-tune access, notifications, and availability for this {meta.singular}.
                  </p>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <form.Field name="owner">
                      {(field) => (
                        <Field>
                          <FieldLabel htmlFor={field.name}>Owner</FieldLabel>
                          <Input
                            id={field.name}
                            value={field.state.value}
                            onChange={(e) => field.handleChange(e.target.value)}
                            onBlur={field.handleBlur}
                          />
                        </Field>
                      )}
                    </form.Field>

                    <form.Field name="visibility">
                      {(field) => (
                        <Field>
                          <FieldLabel htmlFor={field.name}>Visibility</FieldLabel>
                          <Select value={field.state.value} onValueChange={field.handleChange}>
                            <SelectTrigger id={field.name}>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="Internal">Internal</SelectItem>
                              <SelectItem value="Public">Public</SelectItem>
                              <SelectItem value="Private">Private</SelectItem>
                            </SelectContent>
                          </Select>
                        </Field>
                      )}
                    </form.Field>

                    <form.Field name="email">
                      {(field) => (
                        <Field>
                          <FieldLabel htmlFor={field.name}>Notification email</FieldLabel>
                          <Input
                            id={field.name}
                            type="email"
                            value={field.state.value}
                            onChange={(e) => field.handleChange(e.target.value)}
                            onBlur={field.handleBlur}
                            placeholder="team@example.com"
                          />
                        </Field>
                      )}
                    </form.Field>

                    <form.Field name="tags">
                      {(field) => (
                        <Field>
                          <FieldLabel htmlFor={field.name}>Tags</FieldLabel>
                          <Input
                            id={field.name}
                            value={field.state.value}
                            onChange={(e) => field.handleChange(e.target.value)}
                            onBlur={field.handleBlur}
                            placeholder="VIP, priority, partner"
                          />
                        </Field>
                      )}
                    </form.Field>
                  </div>
                </FieldSet>
              </FieldGroup>
            </TabsContent>
          </Tabs>
        </motion.div>
      </div>

      <div
        ref={commentsSectionRef}
        className="rounded-xl bg-surface-container-lowest/80 p-5 shadow-level-1 backdrop-blur-md backdrop-saturate-150"
      >
        <h2 className="flex items-center gap-2 font-headline-md text-headline-md text-on-background">
          <MessageSquare size={17} className="text-secondary" /> Comments
        </h2>

        <div className="mt-4 flex items-start gap-3">
          <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-primary to-secondary font-table-header text-[11px] text-white shadow-level-1">
            {initialsFrom(ACTOR)}
          </span>
          <div className="flex flex-1 items-start gap-2">
            <textarea
              value={commentDraft}
              onChange={(e) => setCommentDraft(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  postComment();
                }
              }}
              rows={2}
              placeholder="Add a comment…"
              className="flex-1 resize-none rounded-md border border-slate-border bg-surface-container-lowest px-3 py-2 font-body-sm text-body-sm text-on-background transition-colors focus:border-secondary focus:outline-none focus:ring-2 focus:ring-secondary/20"
            />
            <Button
              type="button"
              size="sm"
              onClick={postComment}
              disabled={!commentDraft.trim()}
              className="bg-primary text-on-primary hover:bg-primary-container"
            >
              <Send size={14} /> Post
            </Button>
          </div>
        </div>

        {comments.length > 0 ? (
          <Timeline className="mt-6">
            {comments.map((comment, index) => (
              <motion.div
                key={comment.id}
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
              >
                <TimelineItem
                  isLast={index === comments.length - 1}
                  icon={MessageSquare}
                  toneClassName="bg-secondary/10 text-secondary"
                >
                  <p className="text-on-background">
                    <span className="font-semibold">{ACTOR}</span> commented
                  </p>
                  <p className="mt-1 text-on-background">{comment.text}</p>
                  <p className="mt-1 font-body-sm text-body-sm text-outline">{formatTimestamp(comment.timestamp)}</p>
                </TimelineItem>
              </motion.div>
            ))}
          </Timeline>
        ) : (
          <EmptyState icon={MessageSquare} message="No comments yet — be the first to add one." />
        )}
      </div>

      <div
        ref={activitySectionRef}
        className="rounded-xl bg-surface-container-low/80 p-5 shadow-level-1 backdrop-blur-md backdrop-saturate-150"
      >
        <h2 className="flex items-center gap-2 font-headline-md text-headline-md text-on-background">
          <Eye size={17} className="text-primary" /> Activity timeline
        </h2>
        {activity.length > 0 ? (
          <Timeline className="mt-6">
            {activity.map((entry, index) => (
              <motion.div
                key={entry.id}
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
              >
                <TimelineItem
                  isLast={index === activity.length - 1}
                  icon={ACTIVITY_ICON[entry.kind]}
                  toneClassName={ACTIVITY_TONE_CLASS[entry.kind]}
                >
                  <p className="text-on-background">
                    <span className="font-semibold">{entry.actor}</span> {entry.action}
                  </p>
                  <p className="mt-1 font-body-sm text-body-sm text-outline">{formatTimestamp(entry.timestamp)}</p>
                </TimelineItem>
              </motion.div>
            ))}
          </Timeline>
        ) : (
          <EmptyState icon={Eye} message="No activity yet." />
        )}
      </div>

      <AssignDialog
        open={assignDialogOpen}
        onOpenChange={setAssignDialogOpen}
        assignees={assignees}
        actor={ACTOR}
        onAssigned={handleAssigned}
      />
    </div>
  );
}
