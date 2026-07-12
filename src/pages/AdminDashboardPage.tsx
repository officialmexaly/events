import React from 'react';
import {
  ArrowUpRight,
  CalendarDays,
  CheckCircle2,
  CircleDollarSign,
  MoreHorizontal,
  Plus,
  TicketCheck,
  Users } from
'lucide-react';
import { Link } from 'react-router-dom';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow } from
'../components/ui/Table';
import { events, formatNaira } from '../data/events';
const salesPoints = [22, 36, 27, 48, 45, 66, 58, 79, 72, 94, 85, 108];
const attendees = [
{
  name: 'Maya Okafor',
  email: 'maya.okafor@email.com',
  ticket: 'Studio pass',
  status: 'Checked in'
},
{
  name: 'Tunde Balogun',
  email: 'tunde.b@email.com',
  ticket: 'Standard',
  status: 'Checked in'
},
{
  name: 'Amara Eze',
  email: 'amara.eze@email.com',
  ticket: 'Early access',
  status: 'Not checked in'
},
{
  name: 'David Adebayo',
  email: 'david.a@email.com',
  ticket: 'Standard',
  status: 'Not checked in'
}];

export function AdminDashboardPage() {
  const currentEvent = events[0];
  return (
    <main className="min-h-[calc(100vh-64px)] bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-medium text-orange-600">
              Organizer workspace
            </p>
            <h1 className="mt-1 text-3xl font-semibold tracking-tight">
              Good morning, Studio Nine.
            </h1>
            <p className="mt-2 text-sm text-slate-500">
              Here’s how your events are performing today.
            </p>
          </div>
          <Button>
            <Plus size={17} /> Create event
          </Button>
        </div>

        <section
          className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4"
          aria-label="Performance summary">
          
          <MetricCard
            icon={TicketCheck}
            label="Tickets sold"
            value="1,248"
            change="+12.5%"
            tone="orange" />
          
          <MetricCard
            icon={CircleDollarSign}
            label="Gross revenue"
            value={formatNaira(18450000)}
            change="+18.2%"
            tone="violet" />
          
          <MetricCard
            icon={Users}
            label="Total attendees"
            value="1,104"
            change="+8.4%"
            tone="emerald" />
          
          <MetricCard
            icon={CheckCircle2}
            label="Check-in rate"
            value="88.5%"
            change="+4.2%"
            tone="blue" />
          
        </section>

        <section className="mt-8 grid gap-6 lg:grid-cols-[1.55fr_0.8fr]">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
            <div className="flex items-start justify-between">
              <div>
                <h2 className="font-semibold">Sales overview</h2>
                <p className="mt-1 text-sm text-slate-500">
                  Revenue across the last 12 weeks
                </p>
              </div>
              <select
                aria-label="Sales overview period"
                className="rounded-lg border border-slate-200 bg-white px-2 py-1.5 text-sm text-slate-600">
                
                <option>Last 12 weeks</option>
                <option>Last 30 days</option>
              </select>
            </div>
            <div
              className="mt-8 flex h-52 items-end gap-2 sm:gap-3"
              aria-label="Sales trend bar chart">
              
              {salesPoints.map((point, index) =>
              <div
                key={index}
                className="group flex flex-1 flex-col justify-end">
                
                  <span className="mb-2 hidden rounded bg-slate-950 px-1 py-0.5 text-center text-[10px] text-white group-hover:block">
                    {formatNaira(point * 150000)}
                  </span>
                  <div
                  className={`rounded-t-md transition-opacity hover:opacity-80 ${index === salesPoints.length - 1 ? 'bg-orange-500' : 'bg-slate-200'}`}
                  style={{
                    height: `${point / 1.15}%`
                  }} />
                
                </div>
              )}
            </div>
            <div className="mt-3 flex justify-between text-xs text-slate-400">
              <span>Jun 03</span>
              <span>Jul 01</span>
              <span>Jul 29</span>
              <span>Aug 26</span>
            </div>
          </div>

          <div className="rounded-2xl bg-slate-950 p-6 text-white">
            <div className="flex items-center justify-between">
              <span className="flex size-10 items-center justify-center rounded-xl bg-white/10">
                <CalendarDays size={19} />
              </span>
              <Badge className="border-0 bg-emerald-400/15 text-emerald-300">
                Live
              </Badge>
            </div>
            <p className="mt-6 text-sm text-slate-400">Next event</p>
            <h2 className="mt-1 text-xl font-semibold">{currentEvent.title}</h2>
            <p className="mt-2 text-sm text-slate-300">
              {currentEvent.date} · {currentEvent.venue}
            </p>
            <div className="mt-7 grid grid-cols-2 gap-3 border-y border-white/10 py-5">
              <div>
                <p className="text-2xl font-semibold">1,248</p>
                <p className="mt-1 text-xs text-slate-400">of 1,500 sold</p>
              </div>
              <div>
                <p className="text-2xl font-semibold">83%</p>
                <p className="mt-1 text-xs text-slate-400">capacity reached</p>
              </div>
            </div>
            <Button
              variant="secondary"
              className="mt-6 w-full bg-white text-slate-950 hover:bg-slate-100">
              
              Manage event <ArrowUpRight size={16} />
            </Button>
          </div>
        </section>

        <section className="mt-8 rounded-2xl border border-slate-200 bg-white">
          <div className="flex flex-col justify-between gap-4 border-b border-slate-100 p-5 sm:flex-row sm:items-center sm:p-6">
            <div>
              <h2 className="font-semibold">Recent attendees</h2>
              <p className="mt-1 text-sm text-slate-500">
                Lagos Creative Week · {attendees.length} latest registrations
              </p>
            </div>
            <Button variant="outline" size="sm">
              View attendee list <ArrowUpRight size={15} />
            </Button>
          </div>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Attendee</TableHead>
                <TableHead>Ticket type</TableHead>
                <TableHead>Check-in</TableHead>
                <TableHead className="w-10">
                  <span className="sr-only">More</span>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {attendees.map((attendee) =>
              <TableRow key={attendee.email}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <span className="flex size-8 items-center justify-center rounded-full bg-slate-100 text-xs font-semibold text-slate-600">
                        {attendee.name.
                      split(' ').
                      map((part) => part[0]).
                      join('')}
                      </span>
                      <div>
                        <p className="font-medium">{attendee.name}</p>
                        <p className="mt-0.5 text-xs text-slate-500">
                          {attendee.email}
                        </p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="text-sm text-slate-600">
                    {attendee.ticket}
                  </TableCell>
                  <TableCell>
                    <Badge
                    variant="outline"
                    className={
                    attendee.status === 'Checked in' ?
                    'border-emerald-200 bg-emerald-50 text-emerald-700' :
                    'border-slate-200 bg-slate-50 text-slate-600'
                    }>
                    
                      {attendee.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Button
                    variant="ghost"
                    size="icon"
                    aria-label={`More actions for ${attendee.name}`}>
                    
                      <MoreHorizontal size={17} />
                    </Button>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
          <div className="border-t border-slate-100 p-4 text-center">
            <Link
              to="/"
              className="text-sm font-medium text-slate-600 hover:text-slate-950">
              
              Open scanner mode for event day
            </Link>
          </div>
        </section>
      </div>
    </main>);

}
type MetricCardProps = {
  icon: React.ElementType;
  label: string;
  value: string;
  change: string;
  tone: 'orange' | 'violet' | 'emerald' | 'blue';
};
function MetricCard({
  icon: Icon,
  label,
  value,
  change,
  tone
}: MetricCardProps) {
  const styles = {
    orange: 'bg-orange-100 text-orange-700',
    violet: 'bg-violet-100 text-violet-700',
    emerald: 'bg-emerald-100 text-emerald-700',
    blue: 'bg-blue-100 text-blue-700'
  };
  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-5">
      <div className="flex items-start justify-between">
        <span
          className={`flex size-9 items-center justify-center rounded-xl ${styles[tone]}`}>
          
          <Icon size={18} />
        </span>
        <span className="text-xs font-medium text-emerald-600">{change}</span>
      </div>
      <p className="mt-5 text-2xl font-semibold tracking-tight">{value}</p>
      <p className="mt-1 text-sm text-slate-500">{label}</p>
    </article>);

}