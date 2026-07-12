import React, { useEffect, useMemo, useState } from 'react';
import {
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Search,
  SlidersHorizontal } from
'lucide-react';
import { useSearchParams } from 'react-router-dom';
import { EventCard } from '../components/EventCard';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue } from
'../components/ui/Select';
import { eventLocations, events } from '../data/events';
const categories = [
'all',
'Music',
'Technology',
'Food & Drink',
'Arts',
'Wellness',
'Business'];

const pageSize = 12;
export function EventsPage() {
  const [searchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get('q') ?? '');
  const [location, setLocation] = useState(
    searchParams.get('location') ?? 'all'
  );
  const [category, setCategory] = useState(
    searchParams.get('category') ?? 'all'
  );
  const [date, setDate] = useState('all');
  const [page, setPage] = useState(1);
  const filtered = useMemo(
    () =>
    events.filter((event) => {
      const searchable =
      `${event.title} ${event.category} ${event.location} ${event.venue}`.toLowerCase();
      return (
        searchable.includes(query.toLowerCase()) && (
        location === 'all' || event.location === location) && (
        category === 'all' || event.category === category) && (
        date === 'all' || event.date.includes(date)));

    }),
    [query, location, category, date]
  );
  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const visibleEvents = filtered.slice((page - 1) * pageSize, page * pageSize);
  useEffect(() => setPage(1), [query, location, category, date]);
  useEffect(() => {
    setQuery(searchParams.get('q') ?? '');
    setLocation(searchParams.get('location') ?? 'all');
    setCategory(searchParams.get('category') ?? 'all');
  }, [searchParams]);
  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14">
      <div className="max-w-2xl">
        <p className="text-sm font-medium text-orange-600">
          Browse the calendar
        </p>
        <h1 className="mt-1 text-4xl font-semibold tracking-tight sm:text-5xl">
          Every kind of plan, everywhere.
        </h1>
        <p className="mt-4 leading-7 text-slate-600">
          More than 540 experiences across {eventLocations.length} cities. Find
          your next one.
        </p>
      </div>
      <section
        className="mt-9 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
        aria-label="Event filters">
        
        <div className="grid gap-3 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <label className="flex h-11 items-center gap-2 rounded-lg border border-slate-200 px-3 focus-within:ring-2 focus-within:ring-slate-950">
            <Search size={17} className="text-slate-400" />
            <Input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              className="h-auto border-0 p-0 shadow-none focus-visible:ring-0"
              placeholder="Search events or venues" />
            
          </label>
          <Select value={location} onValueChange={setLocation}>
            <SelectTrigger>
              <MapPin size={16} className="mr-2 text-slate-400" />
              <SelectValue placeholder="Location" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All locations</SelectItem>
              {eventLocations.map((place) =>
              <SelectItem key={place} value={place}>
                  {place}
                </SelectItem>
              )}
            </SelectContent>
          </Select>
          <Select value={category} onValueChange={setCategory}>
            <SelectTrigger>
              <SlidersHorizontal size={16} className="mr-2 text-slate-400" />
              <SelectValue placeholder="Category" />
            </SelectTrigger>
            <SelectContent>
              {categories.map((item) =>
              <SelectItem key={item} value={item}>
                  {item === 'all' ? 'All categories' : item}
                </SelectItem>
              )}
            </SelectContent>
          </Select>
          <Select value={date} onValueChange={setDate}>
            <SelectTrigger>
              <CalendarDays size={16} className="mr-2 text-slate-400" />
              <SelectValue placeholder="Date" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All dates</SelectItem>
              <SelectItem value="Aug">August</SelectItem>
              <SelectItem value="Sep">September</SelectItem>
              <SelectItem value="Oct">October</SelectItem>
              <SelectItem value="Nov">November</SelectItem>
              <SelectItem value="Dec">December</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </section>
      <div className="mt-8 flex items-center justify-between">
        <p className="text-sm text-slate-500">
          <span className="font-semibold text-slate-950">
            {filtered.length}
          </span>{' '}
          events found
        </p>
        <p className="text-sm text-slate-500">
          Page {page} of {totalPages}
        </p>
      </div>
      <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {visibleEvents.map((event) =>
        <EventCard key={event.id} event={event} />
        )}
      </div>
      {visibleEvents.length === 0 &&
      <div className="mt-8 rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center">
          <h2 className="font-semibold">No events match those filters.</h2>
          <p className="mt-2 text-sm text-slate-500">
            Clear a filter or try a different search.
          </p>
          <Button
          variant="outline"
          className="mt-5"
          onClick={() => {
            setQuery('');
            setLocation('all');
            setCategory('all');
            setDate('all');
          }}>
          
            Reset filters
          </Button>
        </div>
      }
      {filtered.length > 0 &&
      <nav
        className="mt-10 flex items-center justify-center gap-3"
        aria-label="Event pages">
        
          <Button
          variant="outline"
          disabled={page === 1}
          onClick={() => setPage((current) => current - 1)}>
          
            <ChevronLeft size={16} /> Previous
          </Button>
          <span className="text-sm font-medium">Page {page}</span>
          <Button
          variant="outline"
          disabled={page === totalPages}
          onClick={() => setPage((current) => current + 1)}>
          
            Next <ChevronRight size={16} />
          </Button>
        </nav>
      }
    </main>);

}