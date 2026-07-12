"use client";

import React, { useState } from 'react';
import { CalendarDays, Menu, Search, X } from 'lucide-react';
import Link from 'next/link';
import { NavLink } from '@/components/NavLink';
import { SiteFooter } from '@/components/SiteFooter';
import { Button } from '@/components/ui/Button';
const navItems = [
{
  label: 'Home',
  to: '/'
},
{
  label: 'Events',
  to: '/events'
},
{
  label: 'Gallery',
  to: '/gallery'
},
{
  label: 'About',
  to: '/about'
},
{
  label: 'Contact',
  to: '/contact'
}];

export default function SiteLayout({
  children
}: {
  children: React.ReactNode;
}) {
  const [mobileOpen, setMobileOpen] = useState(false);
  return (
    <div className="min-h-screen w-full bg-stone-50 font-heading text-slate-950">
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-stone-50/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
          <Link
            href="/"
            className="flex items-center gap-2 font-semibold tracking-tight">

            <span className="flex size-8 items-center justify-center rounded-lg bg-slate-950 text-white">
              <CalendarDays size={17} />
            </span>
            Gatherly
          </Link>
          <nav
            className="hidden items-center gap-6 text-sm font-medium text-slate-600 lg:flex"
            aria-label="Public navigation">

            {navItems.map((item) =>
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
              isActive ? 'text-slate-950' : 'hover:text-slate-950'
              }>

                {item.label}
              </NavLink>
            )}
          </nav>
          <div className="flex items-center gap-2">
            <Button
              size="icon"
              variant="ghost"
              className="hidden sm:inline-flex"
              aria-label="Search events">

              <Search size={18} />
            </Button>
            <Link href="/profile" className="hidden md:block">
              <Button variant="ghost" size="sm">
                My tickets
              </Button>
            </Link>
            <Link href="/admin" className="hidden sm:block">
              <Button size="sm">Organizer hub</Button>
            </Link>
            <Button
              size="icon"
              variant="ghost"
              className="lg:hidden"
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((open) => !open)}
              aria-label={mobileOpen ? 'Close navigation' : 'Open navigation'}>

              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </Button>
          </div>
        </div>
        {mobileOpen &&
        <nav
          className="border-t border-slate-200 bg-stone-50 px-4 py-3 lg:hidden"
          aria-label="Mobile navigation">

            <div className="grid gap-1">
              {navItems.map((item) =>
            <NavLink
              key={item.to}
              to={item.to}
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-3 py-2.5 text-sm font-medium hover:bg-slate-100">

                  {item.label}
                </NavLink>
            )}
              <NavLink
              to="/profile"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-3 py-2.5 text-sm font-medium hover:bg-slate-100">

                My tickets
              </NavLink>
              <NavLink
              to="/admin"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-3 py-2.5 text-sm font-medium hover:bg-slate-100">

                Organizer hub
              </NavLink>
            </div>
          </nav>
        }
      </header>
      {children}
      <SiteFooter />
    </div>);

}
