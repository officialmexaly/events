import React from 'react';
import { ArrowRight, Building2, Megaphone, Settings, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAdminData } from '../components/AdminProvider';
import { Button } from '../components/ui/Button';
const shortcuts = [
{
  label: 'Team members',
  description: 'Invite and manage organizer access.',
  to: '/admin/team',
  icon: Users
},
{
  label: 'Venue library',
  description: 'Keep capacity and venue contacts ready.',
  to: '/admin/venues',
  icon: Building2
},
{
  label: 'Campaigns',
  description: 'Create messages for your next audience.',
  to: '/admin/campaigns',
  icon: Megaphone
},
{
  label: 'Workspace settings',
  description: 'Set organization preferences and notifications.',
  to: '/admin/settings',
  icon: Settings
}];

export function AdminWorkspacePage() {
  const { records } = useAdminData();
  return (
    <main className="min-h-[calc(100vh-64px)] bg-slate-100 p-4 sm:p-8">
      <div className="mx-auto max-w-7xl">
        <p className="text-sm font-medium text-orange-600">Workspace</p>
        <h1 className="mt-1 text-3xl font-semibold tracking-tight">
          Studio Nine control room
        </h1>
        <p className="mt-2 max-w-2xl text-slate-500">
          Manage the people, places, and preferences behind your event
          operation.
        </p>
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {[
          [
          'Team members',
          records.team.length,
          'People with workspace access'],

          ['Venues', records.venues.length, 'Active venue records'],
          ['Campaigns', records.campaigns.length, 'Message drafts and sends']].
          map(([label, value, copy]) =>
          <article
            key={label as string}
            className="rounded-2xl border border-slate-200 bg-white p-5">
            
              <p className="text-2xl font-semibold">{value}</p>
              <p className="mt-1 font-medium">{label}</p>
              <p className="mt-1 text-sm text-slate-500">{copy}</p>
            </article>
          )}
        </div>
        <section className="mt-8">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-semibold">Shortcuts</h2>
              <p className="mt-1 text-sm text-slate-500">
                Jump into common workspace tasks.
              </p>
            </div>
            <Link to="/admin/settings">
              <Button variant="outline" size="sm">
                Settings
              </Button>
            </Link>
          </div>
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            {shortcuts.map((shortcut) => {
              const Icon = shortcut.icon;
              return (
                <Link
                  key={shortcut.to}
                  to={shortcut.to}
                  className="group rounded-2xl border border-slate-200 bg-white p-6 hover:border-slate-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950">
                  
                  <span className="flex size-10 items-center justify-center rounded-xl bg-slate-100 text-slate-700">
                    <Icon size={19} />
                  </span>
                  <h3 className="mt-5 font-semibold">{shortcut.label}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-500">
                    {shortcut.description}
                  </p>
                  <span className="mt-5 flex items-center gap-1 text-sm font-medium">
                    Open <ArrowRight size={15} />
                  </span>
                </Link>);

            })}
          </div>
        </section>
        <section className="mt-8 rounded-2xl bg-slate-950 p-6 text-white">
          <h2 className="font-semibold">Prototype notes</h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-300">
            The admin workspace supports local create, update, and delete
            interactions while this page is open. Connect a backend,
            authentication, and authorization layer before using it with live
            event data.
          </p>
        </section>
      </div>
    </main>);

}