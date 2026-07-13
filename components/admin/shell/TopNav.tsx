"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Bell,
  CheckCircle2,
  HelpCircle,
  Keyboard,
  LifeBuoy,
  LogOut,
  Menu,
  Moon,
  Settings,
  Sun,
  User,
  X,
} from "lucide-react";

import { adminGroups } from "@/components/adminConfig";
import { useAdminData } from "@/components/AdminProvider";
import { Button } from "@/components/ui/Button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/DropdownMenu";
import { cn } from "@/lib/utils";
import { AdminSearch } from "@/components/admin/shell/AdminSearch";

function useAdminBreadcrumb(pathname: string) {
  let best: { section: string; title: string; matchLength: number } | null = null;
  for (const group of adminGroups) {
    for (const item of group.items) {
      const matches = item.end ? pathname === item.to : pathname === item.to || pathname.startsWith(`${item.to}/`);
      if (matches && (!best || item.to.length > best.matchLength)) {
        best = { section: group.label, title: item.label, matchLength: item.to.length };
      }
    }
  }
  return best ?? { section: "Admin", title: "Dashboard" };
}

export function TopNav({
  mobileOpen,
  onToggleMobile,
  collapsed,
  dark,
  onToggleDark,
}: {
  mobileOpen: boolean;
  onToggleMobile: () => void;
  collapsed: boolean;
  dark: boolean;
  onToggleDark: () => void;
}) {
  const pathname = usePathname();
  const { section, title } = useAdminBreadcrumb(pathname);
  const { records } = useAdminData();

  const pendingOrders = records.orders.filter((order) => order.paymentStatus === "pending");
  const pendingRefunds = records.refunds.filter((refund) => refund.status === "Pending");
  const notificationCount = pendingOrders.length + pendingRefunds.length;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-30 flex h-20 items-center gap-4 border-b border-slate-border/60 bg-surface-container-lowest/70 px-margin-page shadow-level-1 backdrop-blur-md backdrop-saturate-150 transition-[left] duration-200 ease-out",
        collapsed ? "lg:left-sidebar-w-collapsed" : "lg:left-sidebar-w"
      )}
    >
      <Button
        variant="ghost"
        size="icon"
        className="text-on-background lg:hidden"
        onClick={onToggleMobile}
        aria-label={mobileOpen ? "Close organizer navigation" : "Open organizer navigation"}
      >
        {mobileOpen ? <X size={20} /> : <Menu size={20} />}
      </Button>

      <div className="min-w-0 flex-shrink-0">
        <p className="font-label-caps text-[10px] tracking-[0.12em] text-on-surface-variant">
          ADMIN / {section.toUpperCase()}
        </p>
        <h1 className="truncate font-serif-display text-xl font-bold leading-tight text-on-background">
          {title}
        </h1>
      </div>

      <div className="hidden flex-1 justify-center px-6 md:flex">
        <AdminSearch />
      </div>

      <div className="ml-auto flex items-center gap-2">
        <button
          type="button"
          onClick={onToggleDark}
          className="flex size-9 items-center justify-center rounded-full border border-slate-border text-on-surface-variant transition-all duration-150 hover:scale-105 hover:border-secondary/30 hover:bg-slate-surface hover:text-on-background"
          aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
          title={dark ? "Switch to light theme" : "Switch to dark theme"}
        >
          {dark ? <Sun size={17} /> : <Moon size={17} />}
        </button>

        <DropdownMenu modal={false}>
          <DropdownMenuTrigger asChild>
            <button
              type="button"
              className="flex size-9 items-center justify-center rounded-full border border-slate-border text-on-surface-variant transition-all duration-150 hover:scale-105 hover:border-secondary/30 hover:bg-slate-surface hover:text-on-background"
              aria-label="Help and support"
              title="Help and support"
            >
              <HelpCircle size={17} />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56 rounded-xl border-slate-border bg-surface-container-lowest/90 backdrop-blur-md backdrop-saturate-150">
            <DropdownMenuLabel className="font-label-caps text-label-caps text-on-surface-variant">
              Help &amp; support
            </DropdownMenuLabel>
            <DropdownMenuItem className="gap-2 font-body-sm text-body-sm text-on-background">
              <LifeBuoy size={15} className="text-on-surface-variant" />
              Documentation
            </DropdownMenuItem>
            <DropdownMenuItem className="gap-2 font-body-sm text-body-sm text-on-background">
              <Keyboard size={15} className="text-on-surface-variant" />
              Keyboard shortcuts
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem asChild className="gap-2 font-body-sm text-body-sm text-on-background">
              <Link href="/contact">
                <HelpCircle size={15} className="text-on-surface-variant" />
                Contact support
              </Link>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        <DropdownMenu modal={false}>
          <DropdownMenuTrigger asChild>
            <button
              type="button"
              className="relative flex size-9 items-center justify-center rounded-full border border-slate-border text-on-surface-variant transition-all duration-150 hover:scale-105 hover:border-secondary/30 hover:bg-slate-surface hover:text-on-background"
              aria-label="View notifications"
              title="Notifications"
            >
              <Bell size={17} />
              {notificationCount > 0 ? (
                <span className="absolute right-1.5 top-1.5 size-2 rounded-full border border-surface-container-lowest bg-status-cancelled" />
              ) : null}
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-72 rounded-xl border-slate-border bg-surface-container-lowest/90 backdrop-blur-md backdrop-saturate-150">
            <DropdownMenuLabel className="font-label-caps text-label-caps text-on-surface-variant">
              Notifications
            </DropdownMenuLabel>
            {notificationCount === 0 ? (
              <div className="flex items-center gap-2 px-2 py-3 font-body-sm text-body-sm text-on-surface-variant">
                <CheckCircle2 size={15} className="text-status-active" />
                You&apos;re all caught up.
              </div>
            ) : (
              <>
                {pendingOrders.slice(0, 3).map((order) => (
                  <DropdownMenuItem key={order.id} asChild className="flex-col items-start gap-0.5">
                    <Link href="/admin/orders">
                      <span className="font-table-header text-table-header text-on-background">
                        Payment pending
                      </span>
                      <span className="font-body-sm text-body-sm text-on-surface-variant">
                        {order.name} &middot; {order.eventName}
                      </span>
                    </Link>
                  </DropdownMenuItem>
                ))}
                {pendingRefunds.slice(0, 2).map((refund) => (
                  <DropdownMenuItem key={refund.id} asChild className="flex-col items-start gap-0.5">
                    <Link href="/admin/refunds">
                      <span className="font-table-header text-table-header text-on-background">
                        Refund requested
                      </span>
                      <span className="font-body-sm text-body-sm text-on-surface-variant">{refund.subtitle}</span>
                    </Link>
                  </DropdownMenuItem>
                ))}
              </>
            )}
          </DropdownMenuContent>
        </DropdownMenu>

        <DropdownMenu modal={false}>
          <DropdownMenuTrigger asChild>
            <button
              type="button"
              className="ml-1 flex size-9 items-center justify-center rounded-full bg-gradient-to-br from-primary to-secondary font-table-header text-[11px] text-white shadow-level-1 transition-transform duration-150 hover:scale-105"
              aria-label="Open account menu"
            >
              DO
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56 rounded-xl border-slate-border bg-surface-container-lowest/90 backdrop-blur-md backdrop-saturate-150">
            <DropdownMenuLabel className="font-label-caps text-label-caps text-on-surface-variant">
              Signed in as Douglas
            </DropdownMenuLabel>
            <DropdownMenuItem className="gap-2 font-body-sm text-body-sm text-on-background">
              <User size={15} className="text-on-surface-variant" />
              Profile
            </DropdownMenuItem>
            <DropdownMenuItem asChild className="gap-2 font-body-sm text-body-sm text-on-background">
              <Link href="/admin/workspace">
                <Settings size={15} className="text-on-surface-variant" />
                Account settings
              </Link>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem asChild className="gap-2 font-body-sm text-body-sm text-status-cancelled">
              <Link href="/">
                <LogOut size={15} />
                Log out
              </Link>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
