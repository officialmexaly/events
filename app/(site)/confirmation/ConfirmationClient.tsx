"use client";

import { useEffect } from 'react';
import {
  CalendarPlus,
  CheckCircle2,
  Download,
  MapPin,
  Ticket } from
'lucide-react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { QRCode } from '@/components/QRCode';
import { ScrollReveal } from '@/components/ScrollReveal';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { events, formatNaira } from '@/data/events';

export function ConfirmationClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const eventId = searchParams.get('eventId');
  const quantityParam = searchParams.get('quantity');
  const totalParam = searchParams.get('total');
  const quantity = quantityParam !== null ? Number(quantityParam) : null;
  const total = totalParam !== null ? Number(totalParam) : null;
  const event = events.find((item) => item.id === eventId);
  const isValid =
  Boolean(event) &&
  quantity !== null &&
  !Number.isNaN(quantity) &&
  total !== null &&
  !Number.isNaN(total);

  useEffect(() => {
    if (!isValid) {
      router.replace('/');
    }
  }, [isValid, router]);

  if (!event || quantity === null || total === null || !isValid) return null;

  return (
    <main className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-20">
      <div className="text-center">
        <div className="mx-auto flex size-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
          <CheckCircle2 size={30} />
        </div>
        <p className="mt-5 text-sm font-semibold text-emerald-700">
          Payment simulated successfully
        </p>
        <h1 className="mt-2 text-4xl font-semibold tracking-tight">
          You’re on the list.
        </h1>
        <p className="mx-auto mt-3 max-w-lg text-slate-500">
          Your tickets are ready. In production, they are issued only after your
          secure payment has been verified.
        </p>
      </div>
      <ScrollReveal>
      <section className="mt-10 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl shadow-slate-200/60">
        <div className="relative flex min-h-80 items-center justify-between overflow-hidden bg-slate-950 p-6 text-white">
          <img
            src={event.image}
            alt=""
            aria-hidden="true"
            className="absolute inset-0 h-full w-full object-cover opacity-40" />

          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(2,6,23,0.34)_0%,rgba(2,6,23,0.72)_100%)]" aria-hidden="true" />
          <div className="relative">
            <Badge className={`${event.accent} border-0 text-white`}>
              {event.category}
            </Badge>
            <h2 className="mt-3 text-xl font-semibold text-white drop-shadow-[0_2px_12px_rgba(2,6,23,0.9)]">
              {event.title}
            </h2>
          </div>
          <Ticket size={28} className="relative text-orange-300" />
        </div>
        <div className="grid gap-7 p-6 sm:grid-cols-[1fr_auto] sm:p-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">
              General admission
            </p>
            <div className="mt-6 grid grid-cols-2 gap-5 text-sm">
              <div>
                <p className="text-slate-500">Date</p>
                <p className="mt-1 font-semibold">{event.date}</p>
              </div>
              <div>
                <p className="text-slate-500">Time</p>
                <p className="mt-1 font-semibold">{event.time}</p>
              </div>
              <div>
                <p className="text-slate-500">Venue</p>
                <p className="mt-1 flex items-center gap-1 font-semibold">
                  <MapPin size={13} /> {event.venue}
                </p>
              </div>
              <div>
                <p className="text-slate-500">Tickets</p>
                <p className="mt-1 font-semibold">
                  {quantity} ticket{quantity !== 1 ? 's' : ''}
                </p>
              </div>
            </div>
            <div className="mt-7 border-t border-dashed border-slate-300 pt-5">
              <p className="text-xs text-slate-500">Ticket reference</p>
              <p className="mt-1 font-mono text-sm font-semibold">
                GTH-{event.id.slice(0, 4).toUpperCase()}-84WQ9
              </p>
            </div>
          </div>
          <div className="flex flex-col items-center justify-center border-t border-dashed border-slate-300 pt-6 sm:border-l sm:border-t-0 sm:pl-7 sm:pt-0">
            <QRCode />
            <p className="mt-3 font-mono text-xs text-slate-500">
              Scan at the door
            </p>
          </div>
        </div>
      </section>
      </ScrollReveal>
      <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:justify-center">
        <Link href="/profile">
          <Button size="lg">
            <Download size={17} /> View my tickets
          </Button>
        </Link>
        <Button size="lg" variant="outline">
          <CalendarPlus size={17} /> Add to calendar
        </Button>
        <Link href="/">
          <Button size="lg" variant="ghost">
            Discover more events
          </Button>
        </Link>
      </div>
      <p className="mt-8 text-center text-sm text-slate-500">
        Amount simulated: {formatNaira(total)} · Confirmation sent to
        hello@example.com
      </p>
    </main>);

}
