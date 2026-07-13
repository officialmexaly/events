import React from 'react';
import { ArrowUpRight, MapPin, Users } from 'lucide-react';
import Link from 'next/link';
import { Event, formatNaira } from '@/data/events';
import { Badge } from '@/components/ui/Badge';
type EventCardProps = {
  event: Event;
};
export function EventCard({ event }: EventCardProps) {
  const lowestPrice = Math.min(...event.tiers.map((tier) => tier.price));
  return (
    <article className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
      <Link
        href={`/events/${event.id}`}
        className="block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950">

        <div className="relative aspect-[16/10] overflow-hidden">
          <img
            src={event.image}
            alt={event.imageAlt}
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />

          <Badge
            className={`absolute left-3 top-3 border-0 ${event.accent} text-white`}>

            {event.category}
          </Badge>
          <span className="absolute right-3 top-3 flex size-8 items-center justify-center rounded-full bg-white/90 text-slate-950 backdrop-blur">
            <ArrowUpRight size={16} />
          </span>
        </div>
        <div className="space-y-4 p-5">
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-slate-500">
              {event.date} · {event.time}
            </p>
            <h3 className="text-lg font-semibold tracking-tight">
              {event.title}
            </h3>
          </div>
          <div className="flex items-center justify-between text-sm text-slate-500">
            <span className="flex items-center gap-1.5">
              <MapPin size={15} />
              {event.location}
            </span>
            <span className="flex items-center gap-1.5">
              <Users size={15} />
              {event.attendees.toLocaleString()}
            </span>
          </div>
          <div className="flex items-center justify-between border-t border-slate-100 pt-4 text-sm">
            <span className="text-slate-500">From</span>
            <span className="font-semibold">{formatNaira(lowestPrice)}</span>
          </div>
        </div>
      </Link>
    </article>);

}
