import React, { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Event } from '../data/events';
import { EventCard } from './EventCard';
import { Button } from './ui/Button';
type EventCarouselProps = {
  title: string;
  eyebrow: string;
  events: Event[];
  browseTo: string;
};
export function EventCarousel({
  title,
  eyebrow,
  events,
  browseTo
}: EventCarouselProps) {
  const railRef = useRef<HTMLDivElement>(null);
  function scroll(direction: 'left' | 'right') {
    railRef.current?.scrollBy({
      left: direction === 'left' ? -460 : 460,
      behavior: 'smooth'
    });
  }
  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-orange-600">{eyebrow}</p>
          <h2 className="mt-1 text-3xl font-semibold tracking-tight">
            {title}
          </h2>
        </div>
        <div className="hidden gap-2 sm:flex">
          <Button
            size="icon"
            variant="outline"
            onClick={() => scroll('left')}
            aria-label={`Previous ${title} events`}>
            
            <ChevronLeft size={17} />
          </Button>
          <Button
            size="icon"
            variant="outline"
            onClick={() => scroll('right')}
            aria-label={`Next ${title} events`}>
            
            <ChevronRight size={17} />
          </Button>
        </div>
      </div>
      <div
        ref={railRef}
        className="mt-7 flex snap-x gap-5 overflow-x-auto pb-3 [scrollbar-width:thin]"
        aria-label={`${title} event carousel`}>
        
        {events.map((event) =>
        <div
          key={event.id}
          className="w-[285px] shrink-0 snap-start sm:w-[320px]">
          
            <EventCard event={event} />
          </div>
        )}
      </div>
      <div className="mt-4 flex justify-between sm:hidden">
        <Button size="sm" variant="outline" onClick={() => scroll('left')}>
          <ChevronLeft size={16} /> Back
        </Button>
        <Button size="sm" variant="outline" onClick={() => scroll('right')}>
          Next <ChevronRight size={16} />
        </Button>
      </div>
      <Link
        to={browseTo}
        className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-slate-700 hover:text-slate-950">
        
        Browse all {title.toLowerCase()} <ChevronRight size={16} />
      </Link>
    </section>);

}