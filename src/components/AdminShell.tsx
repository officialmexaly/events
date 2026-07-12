import React, { useState } from 'react';
import {
  CalendarDays,
  ChevronDown,
  Menu,
  Plus,
  ShieldCheck,
  X } from
'lucide-react';
import { Link, NavLink, Outlet } from 'react-router-dom';
import { AdminProvider } from './AdminProvider';
import { adminGroups } from './adminConfig';
import { Button } from './ui/Button';
export function AdminShell() {
  const [mobileOpen, setMobileOpen] = useState(false);
  return (
    <AdminProvider>
      <div className="min-h-screen bg-slate-100 font-heading text-slate-950">
        <header className="sticky top-0 z-50 flex h-16 items-center justify-between border-b border-slate-800 bg-slate-950 px-4 text-white sm:px-6">
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="icon"
              className="text-white hover:bg-white/10 hover:text-white lg:hidden"
              onClick={() => setMobileOpen((open) => !open)}
              aria-label={
              mobileOpen ?
              'Close organizer navigation' :
              'Open organizer navigation'
              }>
              
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </Button>
            <Link
              to="/admin"
              className="flex items-center gap-2 font-semibold tracking-tight">
              
              <span className="flex size-8 items-center justify-center rounded-lg bg-orange-500">
                <CalendarDays size={17} />
              </span>
              Gatherly{' '}
              <span className="hidden text-slate-400 sm:inline">
                / Studio Nine
              </span>
            </Link>
          </div>
          <div className="flex items-center gap-3">
            <span className="hidden text-sm text-slate-400 md:inline">
              Organizer workspace
            </span>
            <Link to="/admin/events/new">
              <Button
                size="sm"
                className="bg-orange-500 text-white hover:bg-orange-600">
                
                <Plus size={15} /> Create event
              </Button>
            </Link>
            <button
              className="flex items-center gap-2 rounded-lg px-1.5 py-1 hover:bg-white/10"
              aria-label="Open organizer account menu">
              
              <span className="flex size-7 items-center justify-center rounded-full bg-violet-400 text-xs font-semibold text-slate-950">
                SN
              </span>
              <ChevronDown size={15} className="hidden sm:block" />
            </button>
          </div>
        </header>

        <div className="flex">
          <aside
            className={`${mobileOpen ? 'fixed inset-x-0 top-16 z-40 block' : 'hidden'} max-h-[calc(100vh-64px)] overflow-y-auto border-b border-slate-200 bg-white p-3 lg:sticky lg:top-16 lg:block lg:h-[calc(100vh-64px)] lg:w-72 lg:shrink-0 lg:border-b-0 lg:border-r`}>
            
            <nav
              className="grid gap-4"
              aria-label="Organizer workspace navigation">
              
              {adminGroups.map((group) =>
              <div key={group.label}>
                  <p className="px-3 text-[11px] font-semibold uppercase tracking-widest text-slate-400">
                    {group.label}
                  </p>
                  <div className="mt-1 grid gap-0.5">
                    {group.items.map((item) => {
                    const Icon = item.icon;
                    return (
                      <NavLink
                        key={item.to}
                        to={item.to}
                        end={item.end}
                        onClick={() => setMobileOpen(false)}
                        className={({ isActive }) =>
                        `flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium ${isActive ? 'bg-slate-950 text-white' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-950'}`
                        }>
                        
                          <Icon size={17} />
                          {item.label}
                        </NavLink>);

                  })}
                  </div>
                </div>
              )}
            </nav>
            <div className="mt-6 rounded-xl bg-orange-50 p-4 text-sm">
              <ShieldCheck size={19} className="text-orange-700" />
              <p className="mt-3 font-semibold text-orange-950">
                Prototype workspace
              </p>
              <p className="mt-1 text-xs leading-5 text-orange-800">
                Create, update, and delete flows work during this session.
                Connect a secure backend for durable collaboration.
              </p>
            </div>
          </aside>
          <div className="min-w-0 flex-1">
            <Outlet />
          </div>
        </div>
      </div>
    </AdminProvider>);

}