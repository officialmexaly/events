"use client";

import React, { useEffect, useState } from "react";
import { Toaster } from "sonner";

import { AdminProvider } from "@/components/AdminProvider";
import { AdminSidebar } from "@/components/AdminSidebar";
import { TopNav } from "@/components/admin/shell/TopNav";
import { cn } from "@/lib/utils";

const THEME_STORAGE_KEY = "gs-admin-theme";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const [dark, setDark] = useState(false);

  useEffect(() => {
    // One-time sync from a browser-only external system (localStorage) on
    // mount. Can't use a lazy useState initializer instead: window isn't
    // available during SSR, so that would cause a light/dark hydration
    // mismatch between server and client markup.
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (stored === "dark") {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- syncing from localStorage, not derivable at render time
      setDark(true);
    }
  }, []);

  useEffect(() => {
    // Radix portals (Dialog/Select/Popover/DropdownMenu content) render as
    // direct children of <body>, not inside this component's JSX tree. If
    // `admin-theme` only lived on a div here, portaled content would sit
    // outside that div in the DOM and lose access to every CSS variable it
    // defines (--gs-*, --popover, --accent, etc.), falling back to browser
    // defaults. Putting the class on <body> instead means portal content —
    // always a descendant of body — inherits the variables correctly.
    document.body.classList.add("admin-theme");
    return () => {
      document.body.classList.remove("admin-theme", "dark");
    };
  }, []);

  useEffect(() => {
    document.body.classList.toggle("dark", dark);
  }, [dark]);

  function toggleDark() {
    setDark((value) => {
      const next = !value;
      window.localStorage.setItem(THEME_STORAGE_KEY, next ? "dark" : "light");
      return next;
    });
  }

  return (
    <AdminProvider>
      <div className="min-h-screen bg-background font-sans text-on-background">
        <TopNav
          mobileOpen={mobileOpen}
          onToggleMobile={() => setMobileOpen((open) => !open)}
          collapsed={collapsed}
          dark={dark}
          onToggleDark={toggleDark}
        />

        <AdminSidebar
          mobileOpen={mobileOpen}
          onCloseMobile={() => setMobileOpen(false)}
          collapsed={collapsed}
          onToggleCollapsed={() => setCollapsed((value) => !value)}
        />

        <main
          className={cn(
            "min-h-screen pt-20 transition-[padding-left] duration-200 ease-out",
            collapsed ? "lg:pl-sidebar-w-collapsed" : "lg:pl-sidebar-w"
          )}
        >
          <div className="mx-auto max-w-[1600px] p-margin-page">
            <div className="rounded-xl bg-surface-container-lowest/70 p-margin-page shadow-2xl backdrop-blur-md backdrop-saturate-150">
              {children}
            </div>
          </div>
        </main>
      </div>
      <Toaster theme={dark ? "dark" : "light"} position="bottom-right" richColors />
    </AdminProvider>
  );
}
