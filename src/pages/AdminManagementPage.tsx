import React from 'react';
import {
  CalendarDays,
  Download,
  MoreHorizontal,
  Plus,
  Search,
  Users } from
'lucide-react';
import { useLocation } from 'react-router-dom';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow } from
'../components/ui/Table';
import { events, formatNaira } from '../data/events';
const pageContent: Record<
  string,
  {
    eyebrow: string;
    title: string;
    description: string;
    action: string;
  }> =
{
  '/admin/events': {
    eyebrow: 'Event management',
    title: 'Your events',
    description:
    'Manage publishing, capacity, ticket inventory, and event-day details.',
    action: 'Create event'
  },
  '/admin/create-event': {
    eyebrow: 'Event management',
    title: 'Create an event',
    description:
    'Build a polished event page with everything guests need to know.',
    action: 'Save draft'
  },
  '/admin/ticket-types': {
    eyebrow: 'Ticket management',
    title: 'Ticket types',
    description:
    'Set prices, inventory, access rules, and ticket availability.',
    action: 'Add ticket type'
  },
  '/admin/orders': {
    eyebrow: 'Sales operations',
    title: 'Orders',
    description:
    'Search every transaction, resend receipts, and support your guests.',
    action: 'Export orders'
  },
  '/admin/attendees': {
    eyebrow: 'Guest management',
    title: 'Attendees',
    description: 'See your guest list, ticket types, and check-in history.',
    action: 'Export attendees'
  },
  '/admin/check-in': {
    eyebrow: 'Event day',
    title: 'Check-in desk',
    description: 'Keep arrivals moving with a fast, clear guest list.',
    action: 'Open scanner'
  },
  '/admin/payouts': {
    eyebrow: 'Financials',
    title: 'Payouts',
    description: 'Track your event balances and upcoming payouts.',
    action: 'Download statement'
  },
  '/admin/promo-codes': {
    eyebrow: 'Marketing tools',
    title: 'Promo codes',
    description: 'Create incentives and measure how your audience converts.',
    action: 'Create code'
  },
  '/admin/analytics': {
    eyebrow: 'Performance',
    title: 'Analytics',
    description: 'Understand sales velocity, conversion, and guest attendance.',
    action: 'Export report'
  },
  '/admin/settings': {
    eyebrow: 'Workspace',
    title: 'Team & settings',
    description:
    'Manage your organization, team permissions, and billing details.',
    action: 'Invite teammate'
  }
};
export function AdminManagementPage() {
  const location = useLocation();
  const content = pageContent[location.pathname] ?? pageContent['/admin/events'];
  const rows =
  location.pathname === '/admin/events' ?
  events.slice(0, 6).map((event, index) => ({
    primary: event.title,
    secondary: `${event.date} · ${event.location}`,
    status: index % 3 === 0 ? 'Draft' : 'Published',
    value: `${120 + index * 87} sold`
  })) :
  [
  {
    primary: 'Lagos Creative Week',
    secondary: 'Updated 4 min ago',
    status: 'Active',
    value: formatNaira(18450000)
  },
  {
    primary: "Product Lab '25",
    secondary: 'Updated 18 min ago',
    status: 'Active',
    value: formatNaira(9600000)
  },
  {
    primary: 'Sunday Sounds',
    secondary: 'Updated yesterday',
    status: 'Scheduled',
    value: formatNaira(7400000)
  },
  {
    primary: 'Market After Dark',
    secondary: 'Updated 2 days ago',
    status: 'Draft',
    value: formatNaira(2200000)
  }];

  const isCreate = location.pathname === '/admin/create-event';
  return (
    <main className="min-h-[calc(100vh-64px)] bg-slate-100 p-4 sm:p-8">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-medium text-orange-600">
              {content.eyebrow}
            </p>
            <h1 className="mt-1 text-3xl font-semibold tracking-tight">
              {content.title}
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">
              {content.description}
            </p>
          </div>
          <Button>
            {location.pathname === '/admin/orders' ||
            location.pathname === '/admin/attendees' ||
            location.pathname === '/admin/payouts' ||
            location.pathname === '/admin/analytics' ?
            <Download size={16} /> :

            <Plus size={16} />
            }
            {content.action}
          </Button>
        </div>
        {isCreate ?
        <EventForm /> :

        <section className="mt-8 overflow-hidden rounded-2xl border border-slate-200 bg-white">
            <div className="flex flex-col gap-3 border-b border-slate-100 p-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="relative max-w-sm flex-1">
                <Search
                size={16}
                className="absolute left-3 top-2.5 text-slate-400" />
              
                <Input className="pl-9" placeholder="Search records" />
              </div>
              <Button variant="outline" size="sm">
                Filters
              </Button>
            </div>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>
                    {location.pathname === '/admin/attendees' ?
                  'Guest' :
                  'Name'}
                  </TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Value</TableHead>
                  <TableHead className="w-10">
                    <span className="sr-only">Actions</span>
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {rows.map((row) =>
              <TableRow key={row.primary}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <span className="flex size-9 items-center justify-center rounded-lg bg-slate-100 text-slate-600">
                          {location.pathname === '/admin/attendees' ?
                      <Users size={16} /> :

                      <CalendarDays size={16} />
                      }
                        </span>
                        <div>
                          <p className="font-medium">{row.primary}</p>
                          <p className="mt-0.5 text-xs text-slate-500">
                            {row.secondary}
                          </p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge
                    variant="outline"
                    className={
                    row.status === 'Draft' ?
                    'border-amber-200 bg-amber-50 text-amber-700' :
                    'border-emerald-200 bg-emerald-50 text-emerald-700'
                    }>
                    
                        {row.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="font-medium">{row.value}</TableCell>
                    <TableCell>
                      <Button
                    variant="ghost"
                    size="icon"
                    aria-label={`Actions for ${row.primary}`}>
                    
                        <MoreHorizontal size={17} />
                      </Button>
                    </TableCell>
                  </TableRow>
              )}
              </TableBody>
            </Table>
          </section>
        }
        {!isCreate &&
        <section className="mt-6 grid gap-4 md:grid-cols-3">
            {['Guest experience', 'Operations ready', 'Revenue healthy'].map(
            (title, index) =>
            <article
              key={title}
              className="rounded-2xl border border-slate-200 bg-white p-5">
              
                  <p className="text-sm font-semibold">{title}</p>
                  <p className="mt-2 text-sm leading-6 text-slate-500">
                    {index === 0 ?
                'Keep every guest informed with clear, timely event details.' :
                index === 1 ?
                'Your team has the tools to run a smooth event day.' :
                'Sales are trending ahead of the previous event cycle.'}
                  </p>
                </article>

          )}
          </section>
        }
      </div>
    </main>);

}
function EventForm() {
  return (
    <form className="mt-8 grid gap-6 lg:grid-cols-[1fr_320px]">
      <section className="rounded-2xl border border-slate-200 bg-white p-6">
        <h2 className="font-semibold">Event details</h2>
        <div className="mt-5 grid gap-5 sm:grid-cols-2">
          <FormField label="Event title">
            <Input placeholder="e.g. Lagos Creative Week" />
          </FormField>
          <FormField label="Category">
            <select className="h-9 rounded-md border border-input bg-transparent px-3 text-sm">
              <option>Arts</option>
              <option>Music</option>
              <option>Technology</option>
            </select>
          </FormField>
          <FormField label="Date">
            <Input type="date" />
          </FormField>
          <FormField label="Start time">
            <Input type="time" />
          </FormField>
          <FormField label="Location">
            <Input placeholder="City" />
          </FormField>
          <FormField label="Venue">
            <Input placeholder="Venue name" />
          </FormField>
          <FormField label="Description" className="sm:col-span-2">
            <textarea
              rows={5}
              className="resize-none rounded-md border border-input bg-transparent px-3 py-2 text-sm"
              placeholder="What should guests expect?" />
            
          </FormField>
        </div>
      </section>
      <aside className="h-fit rounded-2xl bg-slate-950 p-6 text-white">
        <h2 className="font-semibold">Ready to publish?</h2>
        <p className="mt-2 text-sm leading-6 text-slate-300">
          Save this draft now and add tickets when your event details are final.
        </p>
        <Button
          type="button"
          className="mt-6 w-full bg-orange-500 hover:bg-orange-600">
          
          Save draft
        </Button>
        <Button
          type="button"
          variant="ghost"
          className="mt-2 w-full text-white hover:bg-white/10 hover:text-white">
          
          Preview event
        </Button>
      </aside>
    </form>);

}
type FormFieldProps = {
  label: string;
  children: React.ReactNode;
  className?: string;
};
function FormField({ label, children, className = '' }: FormFieldProps) {
  return (
    <label className={`grid gap-2 text-sm font-medium ${className}`}>
      <span>{label}</span>
      {children}
    </label>);

}