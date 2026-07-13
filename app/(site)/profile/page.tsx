import type { Metadata } from 'next';
import {
  ChevronRight,
  Download,
  ReceiptText,
  Settings,
  Ticket } from
'lucide-react';
import Link from 'next/link';
import { PageHeroCarousel } from '@/components/PageHeroCarousel';
import { QRCode } from '@/components/QRCode';
import { ScrollReveal } from '@/components/ScrollReveal';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { events, formatNaira } from '@/data/events';

export const metadata: Metadata = {
  title: 'My tickets — Gatherly',
  description: 'Your upcoming events, tickets, and transaction history.'
};

const upcoming = events[0];

const profileSlides = [
  {
    image: upcoming.image,
    alt: upcoming.imageAlt,
  },
  {
    image: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1400&q=85',
    alt: 'Crowd celebrating at a nighttime event',
  },
  {
    image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1400&q=85',
    alt: 'Team planning a creative event together',
  },
];

export default function ProfilePage() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <PageHeroCarousel
        eyebrow="Your Gatherly"
        title="Good to see you, Ada."
        description="Everything you’re looking forward to, in one place."
        slides={profileSlides}
      >
        <Button
          variant="outline"
          className="w-fit border-white/30 bg-transparent text-white hover:bg-white/10 hover:text-white">

          <Settings size={16} /> Account settings
        </Button>
      </PageHeroCarousel>
      <ScrollReveal>
      <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_290px]">
        <section>
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold">Upcoming events</h2>
            <Link
              href="/"
              className="text-sm font-medium text-slate-600 hover:text-slate-950">

              Explore events
            </Link>
          </div>
          <article className="mt-5 grid overflow-hidden rounded-2xl border border-slate-200 bg-white sm:grid-cols-[190px_1fr]">
            <img
              src={upcoming.image}
              alt={upcoming.imageAlt}
              className="h-48 w-full object-cover sm:h-full" />

            <div className="flex flex-col justify-between p-5">
              <div>
                <Badge className={`${upcoming.accent} border-0 text-white`}>
                  {upcoming.category}
                </Badge>
                <h3 className="mt-3 text-xl font-semibold">{upcoming.title}</h3>
                <p className="mt-1 text-sm text-slate-500">
                  {upcoming.date} · {upcoming.time} · {upcoming.venue}
                </p>
              </div>
              <div className="mt-5 flex flex-wrap gap-2">
                <Link href={`/events/${upcoming.id}`}>
                  <Button size="sm">View event</Button>
                </Link>
                <Button size="sm" variant="outline">
                  <Download size={14} /> Download ticket
                </Button>
              </div>
            </div>
          </article>
          <h2 className="mt-10 text-xl font-semibold">Transaction history</h2>
          <div className="mt-4 divide-y divide-slate-100 overflow-hidden rounded-2xl border border-slate-200 bg-white">
            {[
            {
              title: 'Lagos Creative Week',
              date: 'Aug 02, 2025',
              amount: 12000
            },
            {
              title: 'Sunday Sounds',
              date: 'Jul 19, 2025',
              amount: 7500
            }].
            map((transaction) =>
            <div
              key={transaction.title}
              className="flex items-center gap-4 p-4 sm:p-5">

                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-600">
                  <ReceiptText size={18} />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold">
                    {transaction.title}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    {transaction.date} · Paystack
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold">
                    {formatNaira(transaction.amount)}
                  </p>
                  <Badge
                  variant="outline"
                  className="mt-1 border-emerald-200 bg-emerald-50 text-emerald-700">

                    Successful
                  </Badge>
                </div>
              </div>
            )}
          </div>
        </section>
        <aside className="h-fit rounded-2xl bg-slate-950 p-6 text-white">
          <span className="flex size-10 items-center justify-center rounded-xl bg-white/10">
            <Ticket size={19} />
          </span>
          <h2 className="mt-5 font-semibold">Your next entry</h2>
          <p className="mt-2 text-sm leading-6 text-slate-300">
            Have your QR ticket ready when you arrive. Doors open at 9:30 AM.
          </p>
          <div className="mt-6 rounded-xl bg-white p-3">
            <QRCode size="small" />
          </div>
          <Link
            href={`/events/${upcoming.id}`}
            className="mt-5 flex items-center justify-between text-sm font-medium text-orange-300">

            Open ticket <ChevronRight size={16} />
          </Link>
        </aside>
      </div>
      </ScrollReveal>
    </main>);

}
