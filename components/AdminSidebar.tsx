"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { CalendarDays, ChevronDown, ChevronsLeft, LogOut } from "lucide-react";

import { adminGroups } from "@/components/adminConfig";
import { cn } from "@/lib/utils";

type AdminSidebarProps = {
  mobileOpen: boolean;
  onCloseMobile: () => void;
  collapsed: boolean;
  onToggleCollapsed: () => void;
};

export function AdminSidebar({ mobileOpen, onCloseMobile, collapsed, onToggleCollapsed }: AdminSidebarProps) {
  const pathname = usePathname();
  const [closedGroups, setClosedGroups] = useState<Record<string, boolean>>({});

  function isActive(to: string, end?: boolean) {
    return end ? pathname === to : pathname === to || pathname.startsWith(`${to}/`);
  }

  function toggleGroup(label: string) {
    setClosedGroups((current) => ({ ...current, [label]: !current[label] }));
  }

  return (
    <aside
      className={cn(
        mobileOpen ? "fixed inset-y-0 left-0 z-50 block w-72" : "hidden",
        "lg:fixed lg:inset-y-0 lg:left-0 lg:z-40 lg:block lg:transition-[width] lg:duration-200 lg:ease-out",
        collapsed ? "lg:w-sidebar-w-collapsed" : "lg:w-sidebar-w"
      )}
    >
      <div className="flex h-full flex-col overflow-hidden border-r border-slate-border/60 bg-surface-container-lowest/70 shadow-level-1 backdrop-blur-md backdrop-saturate-150">
        <div className={cn("flex h-20 items-center justify-between border-b border-slate-border/60 px-4", collapsed ? "justify-center" : "")}>
          {!collapsed ? (
            <div className="flex min-w-0 items-center gap-2.5">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-primary-container text-on-primary shadow-level-1">
                <CalendarDays size={17} />
              </span>
              <div className="min-w-0">
                <p className="font-label-caps text-[10px] tracking-[0.14em] text-on-surface-variant">COMMAND CENTER</p>
                <p className="truncate font-serif-display text-base font-bold leading-tight text-on-background">
                  Gatherly Studio
                </p>
              </div>
            </div>
          ) : (
            <button
              type="button"
              onClick={onToggleCollapsed}
              className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-primary-container text-on-primary shadow-level-1 transition-transform duration-150 hover:scale-105"
              aria-label="Expand sidebar"
            >
              <CalendarDays size={17} />
            </button>
          )}
          {!collapsed ? (
            <button
              type="button"
              onClick={onToggleCollapsed}
              className="hidden size-7 shrink-0 items-center justify-center rounded-full border border-slate-border text-on-surface-variant transition-all duration-150 hover:scale-105 hover:bg-slate-surface hover:text-on-background lg:flex"
              aria-label="Collapse sidebar"
            >
              <ChevronsLeft size={13} />
            </button>
          ) : null}
        </div>

        <nav className="flex-1 overflow-y-auto px-3 pb-6 pt-6" aria-label="Organizer workspace navigation">
          <div className="flex flex-col gap-1">
            {adminGroups.map((group) => {
              const groupOpen = collapsed || !closedGroups[group.label];
              return (
                <div key={group.label} className="pb-3">
                  {!collapsed ? (
                    <button
                      type="button"
                      onClick={() => toggleGroup(group.label)}
                      aria-expanded={groupOpen}
                      className="flex w-full items-center justify-between rounded-md px-3 py-1.5 font-label-caps text-[10px] tracking-[0.12em] text-on-surface-variant transition-colors hover:bg-slate-surface/60 hover:text-on-background"
                    >
                      {group.label.toUpperCase()}
                      <ChevronDown
                        size={13}
                        className={cn("transition-transform duration-200", groupOpen ? "" : "-rotate-90")}
                      />
                    </button>
                  ) : null}
                  <AnimatePresence initial={false}>
                    {groupOpen ? (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.18, ease: "easeOut" }}
                        className="overflow-hidden"
                      >
                        <div className="flex flex-col gap-0.5 pt-0.5">
                          {group.items.map((item) => {
                            const Icon = item.icon;
                            const active = isActive(item.to, item.end);
                            return (
                              <Link
                                key={item.to}
                                href={item.to}
                                onClick={onCloseMobile}
                                title={collapsed ? item.label : undefined}
                                className={cn(
                                  "group relative flex items-center gap-3 rounded-xl px-3 py-2.5 font-table-header text-table-header transition-all duration-150",
                                  collapsed ? "justify-center px-0" : "",
                                  active
                                    ? "font-semibold text-primary"
                                    : "text-on-surface-variant hover:translate-x-0.5 hover:text-on-background"
                                )}
                              >
                                {active ? (
                                  <motion.span
                                    layoutId="admin-nav-active"
                                    className="absolute inset-0 rounded-xl border-l-[3px] border-secondary bg-primary/10 shadow-level-1"
                                    transition={{ type: "spring", stiffness: 480, damping: 38 }}
                                  />
                                ) : (
                                  <span className="absolute inset-0 rounded-xl bg-slate-surface opacity-0 transition-opacity duration-150 group-hover:opacity-100" />
                                )}
                                <Icon
                                  size={17}
                                  className={cn(
                                    "relative z-10 shrink-0 transition-colors",
                                    active ? "text-primary" : "text-on-surface-variant group-hover:text-primary"
                                  )}
                                />
                                {!collapsed ? <span className="relative z-10 truncate">{item.label}</span> : null}
                              </Link>
                            );
                          })}
                        </div>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </nav>

        <div className={cn("p-3", collapsed ? "flex flex-col items-center gap-2" : "")}>
          {!collapsed ? (
            <div className="group flex items-center gap-2.5 rounded-xl border border-slate-border/60 bg-surface-container-lowest/80 px-2.5 py-2 shadow-level-1 transition-colors hover:border-secondary/30">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-primary to-secondary font-table-header text-[11px] text-white shadow-level-1">
                DO
              </span>
              <div className="min-w-0 leading-tight">
                <p className="font-label-caps text-[9px] tracking-[0.1em] text-on-surface-variant">SIGNED IN</p>
                <p className="truncate font-table-header text-table-header text-on-background">Douglas</p>
              </div>
              <Link
                href="/"
                className="ml-auto flex size-8 shrink-0 items-center justify-center rounded-full text-on-surface-variant transition-all duration-150 hover:scale-105 hover:bg-status-cancelled/10 hover:text-status-cancelled"
                aria-label="Log out"
                title="Log out"
              >
                <LogOut size={14} />
              </Link>
            </div>
          ) : (
            <>
              <span className="flex size-9 items-center justify-center rounded-full bg-gradient-to-br from-primary to-secondary font-table-header text-[11px] text-white shadow-level-1">
                DO
              </span>
              <Link
                href="/"
                className="flex size-8 items-center justify-center rounded-full text-on-surface-variant transition-all duration-150 hover:scale-105 hover:bg-status-cancelled/10 hover:text-status-cancelled"
                aria-label="Log out"
                title="Log out"
              >
                <LogOut size={13} />
              </Link>
            </>
          )}
        </div>
      </div>
    </aside>
  );
}
