"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { CalendarDays, Menu, Search, Ticket, X } from "lucide-react";

import { NavLink } from "@/components/NavLink";
import { Button } from "@/components/ui/Button";

const navItems = [
  { label: "Home", to: "/" },
  { label: "Events", to: "/events" },
  { label: "Gallery", to: "/gallery" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
];

type NavbarProps = {
  transparent?: boolean;
};

export function Navbar({ transparent = false }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    if (!transparent) {
      setScrolled(false);
      return;
    }

    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [transparent]);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const overlay = transparent && !scrolled && !mobileOpen;
  const shellClassName = overlay
    ? "border-transparent bg-transparent text-white"
    : "border-white bg-white text-slate-950 shadow-[0_28px_80px_-24px_rgba(15,23,42,0.45)]";

  const brandMuted = overlay ? "text-white/80" : "text-slate-500";
  const navMuted = overlay ? "text-white/70" : "text-slate-600";
  const actionGhost = overlay
    ? "text-white hover:bg-white/10 hover:text-white"
    : "text-slate-700 hover:bg-slate-100 hover:text-slate-950";

  return (
    <header
      className={`inset-x-0 top-0 z-40 px-3 pt-3 sm:px-4 sm:pt-4 ${
        transparent ? "fixed" : "sticky"
      }`}
    >
      <div
        className={`mx-auto max-w-7xl rounded-2xl border transition-all duration-300 ${shellClassName}`}
      >
        <div className="flex h-16 items-center justify-between gap-3 px-4 sm:px-5">
          <Link
            href="/"
            className="group flex items-center gap-3 rounded-full pr-2 font-semibold tracking-tight transition-opacity hover:opacity-90"
          >
            <span
              className={`flex size-10 items-center justify-center rounded-full border transition-colors ${
                overlay
                  ? "border-white/[0.15] bg-white/[0.12] text-white shadow-[0_0_0_1px_rgba(255,255,255,0.05)]"
                  : "border-slate-200 bg-slate-950 text-white"
              }`}
            >
              <CalendarDays size={18} />
            </span>
            <span className="flex flex-col leading-tight">
              <span className="text-[0.95rem] font-semibold">Gatherly</span>
              <span className={`text-[0.72rem] font-medium ${brandMuted}`}>
                Curated experiences
              </span>
            </span>
          </Link>

          <nav
            className={`hidden items-center gap-1 rounded-full border px-2 py-1 lg:flex ${
              overlay
                ? "border-white/10 bg-transparent"
                : "border-orange-900 bg-orange-950"
            }`}
            aria-label="Public navigation"
          >
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                  className={({ isActive }) =>
                    [
                      "rounded-full px-4 py-2 text-sm font-medium transition-colors",
                      isActive
                        ? overlay
                          ? "bg-orange-100 text-orange-950"
                          : "bg-orange-100 text-orange-950"
                        : overlay
                          ? "text-orange-50/85 hover:bg-orange-400/20 hover:text-white"
                          : "text-orange-100/80 hover:bg-white/10 hover:text-white",
                    ].join(" ")
                  }
                >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Button
              size="icon"
              variant="ghost"
              className={`${actionGhost} hidden sm:inline-flex`}
              aria-label="Search events"
            >
              <Search size={18} />
            </Button>

            <Button
              asChild
              variant="ghost"
              size="sm"
              className={`${actionGhost} hidden md:inline-flex`}
            >
              <Link href="/profile">
                <Ticket size={16} />
                My tickets
              </Link>
            </Button>

            <Button
              asChild
              size="sm"
              className={`hidden sm:inline-flex ${
                overlay
                  ? "bg-white text-slate-950 hover:bg-white/90"
                  : "bg-slate-950 text-white hover:bg-slate-800"
              }`}
            >
              <Link href="/admin">Organizer hub</Link>
            </Button>

            <Button
              size="icon"
              variant="ghost"
              className={`${actionGhost} lg:hidden`}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((open) => !open)}
              aria-label={mobileOpen ? "Close navigation" : "Open navigation"}
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </Button>
          </div>
        </div>

        <div
          className={`grid overflow-hidden border-t transition-[grid-template-rows,opacity] duration-300 lg:hidden ${
            mobileOpen
              ? overlay
                ? "grid-rows-[1fr] border-white/10 opacity-100"
                : "grid-rows-[1fr] border-slate-200/80 opacity-100"
              : "grid-rows-[0fr] border-transparent opacity-0"
          }`}
        >
          <nav
            className={`min-h-0 px-3 pb-3 pt-2 ${
              overlay ? "bg-black/30" : "bg-white"
            }`}
            aria-label="Mobile navigation"
          >
            <div className="grid gap-1">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === "/"}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    [
                      "rounded-xl px-4 py-3 text-sm font-medium transition-colors",
                      isActive
                        ? overlay
                          ? "bg-white/[0.12] text-white"
                          : "bg-slate-950 text-white"
                        : overlay
                          ? "text-white/80 hover:bg-white/10 hover:text-white"
                          : "text-slate-700 hover:bg-slate-100 hover:text-slate-950",
                    ].join(" ")
                  }
                >
                  {item.label}
                </NavLink>
              ))}

              <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
                <NavLink
                  to="/profile"
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
                    overlay
                      ? "bg-white/10 text-white hover:bg-white/[0.15]"
                      : "bg-slate-100 text-slate-900 hover:bg-slate-200"
                  }`}
                >
                  <Ticket size={16} />
                  My tickets
                </NavLink>

                <NavLink
                  to="/admin"
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center justify-center rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
                    overlay
                      ? "bg-white text-slate-950 hover:bg-white/90"
                      : "bg-slate-950 text-white hover:bg-slate-800"
                  }`}
                >
                  Organizer hub
                </NavLink>
              </div>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}
