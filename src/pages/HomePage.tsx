import React, { useMemo, useState, memo, Component } from 'react';
import {
  ArrowDown,
  ArrowRight,
  CalendarCheck2,
  Check,
  Handshake,
  MapPin,
  Search,
  ShieldCheck,
  Sparkles,
  Ticket } from
'lucide-react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { EventCarousel } from '../components/EventCarousel';
import { EventCard } from '../components/EventCard';
import { ParallaxScene } from '../components/ParallaxScene';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue } from
'../components/ui/Select';
import { EventCategory, eventLocations, events } from '../data/events';
import { useScreenInit } from '../useScreenInit.js';
const categoryOrder: EventCategory[] = [
'Music',
'Technology',
'Food & Drink',
'Arts',
'Wellness',
'Business'];

export function HomePage() {
  const screenInit = useScreenInit() as {
    query?: string;
  };
  const [query, setQuery] = useState(screenInit.query ?? '');
  const [location, setLocation] = useState('all');
  const reduceMotion = useReducedMotion();
  const suggestions = useMemo(
    () =>
    events.
    filter(
      (event) =>
      (location === 'all' || event.location === location) &&
      event.title.toLowerCase().includes(query.toLowerCase())
    ).
    slice(0, 4),
    [location, query]
  );
  function scrollToFeed() {
    document.getElementById('discover-feed')?.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    });
  }
  return (
    <main>
      <section className="relative overflow-hidden bg-slate-950 text-white">
        <div className="absolute inset-0" aria-hidden="true">
          <ParallaxScene
            image="https://images.unsplash.com/photo-1531058020387-3be344556be6?auto=format&fit=crop&w=1800&q=90"
            alt=""
            className="h-full"
            depth="strong" />
          
        </div>
        <div className="relative mx-auto grid min-h-[650px] max-w-7xl items-end gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:py-20">
          <motion.div
            initial={
            reduceMotion ?
            false :
            {
              opacity: 0,
              y: 24
            }
            }
            animate={{
              opacity: 1,
              y: 0
            }}
            transition={{
              duration: 0.55,
              ease: [0.22, 1, 0.36, 1]
            }}>
            
            <p className="mb-5 flex items-center gap-2 text-sm font-medium text-orange-200">
              <Sparkles size={16} /> The new social calendar
            </p>
            <h1 className="max-w-3xl text-5xl font-semibold leading-[0.95] tracking-[-0.055em] sm:text-7xl">
              Find the room{' '}
              <span className="text-orange-300">that moves you.</span>
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-8 text-slate-200">
              Find {events.length.toLocaleString()} ways to meet, make, listen,
              and build a life with more stories in it.
            </p>
            <button
              type="button"
              onClick={scrollToFeed}
              className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-orange-300">
              
              <ArrowDown size={17} /> See what’s happening
            </button>
          </motion.div>
          <motion.div
            initial={
            reduceMotion ?
            false :
            {
              opacity: 0,
              y: 30
            }
            }
            animate={{
              opacity: 1,
              y: 0
            }}
            transition={{
              duration: 0.6,
              delay: 0.1,
              ease: [0.22, 1, 0.36, 1]
            }}
            className="rounded-2xl bg-white p-3 text-slate-950 shadow-2xl">
            
            <label className="flex h-12 items-center gap-2 rounded-xl px-3 focus-within:bg-slate-50">
              <Search size={18} className="text-slate-400" />
              <Input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                className="h-auto border-0 p-0 shadow-none focus-visible:ring-0"
                placeholder="Search music, makers, ideas..." />
              
            </label>
            <Select value={location} onValueChange={setLocation}>
              <SelectTrigger className="mt-2 h-12 border-0">
                <MapPin size={17} className="mr-2 text-slate-400" />
                <SelectValue placeholder="Any location" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Any location</SelectItem>
                {eventLocations.slice(0, 15).map((place) =>
                <SelectItem key={place} value={place}>
                    {place}
                  </SelectItem>
                )}
              </SelectContent>
            </Select>
            <Link
              to={`/events${query || location !== 'all' ? `?q=${encodeURIComponent(query)}&location=${encodeURIComponent(location)}` : ''}`}>
              
              <Button className="mt-2 h-12 w-full">
                Explore events <ArrowRight size={17} />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      <section
        id="discover-feed"
        className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-medium text-orange-600">
              Start somewhere good
            </p>
            <h2 className="mt-1 text-3xl font-semibold tracking-tight">
              New on your radar.
            </h2>
          </div>
          <Link to="/events">
            <Button variant="outline">
              Browse all events <ArrowRight size={16} />
            </Button>
          </Link>
        </div>
        <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {suggestions.map((event) =>
          <EventCard key={event.id} event={event} />
          )}
        </div>
      </section>

      {categoryOrder.map((category, index) =>
      <EventCarousel
        key={category}
        eyebrow={
        index % 2 === 0 ?
        'Curated for the moment' :
        'Keep your calendar interesting'
        }
        title={category}
        events={events.
        filter((event) => event.category === category).
        slice(index * 3, index * 3 + 8)}
        browseTo={`/events?category=${encodeURIComponent(category)}`} />

      )}

      <section className="bg-orange-50 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-orange-700">Why Gatherly</p>
            <h2 className="mt-2 text-4xl font-semibold tracking-tight">
              A calendar that gives more back.
            </h2>
            <p className="mt-4 leading-7 text-slate-600">
              Less searching. Better plans. A smarter way to support the people
              making culture happen around you.
            </p>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {[
            {
              icon: Sparkles,
              title: 'Find your people',
              copy: 'Discover experiences selected for curiosity, not just popularity.'
            },
            {
              icon: CalendarCheck2,
              title: 'Book with confidence',
              copy: 'Clear ticket details and a familiar, simple checkout flow.'
            },
            {
              icon: Handshake,
              title: 'Build something bigger',
              copy: 'Organizers get one home for sales, guests, and event day.'
            }].
            map((item) => {
              const Icon = item.icon;
              return (
                <article key={item.title} className="rounded-2xl bg-white p-6">
                  <span className="flex size-11 items-center justify-center rounded-xl bg-orange-100 text-orange-700">
                    <Icon size={20} />
                  </span>
                  <h3 className="mt-5 font-semibold">{item.title}</h3>
                  <p className="mt-2 leading-7 text-slate-600">{item.copy}</p>
                </article>);

            })}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
          <div>
            <p className="text-sm font-medium text-orange-600">How it works</p>
            <h2 className="mt-2 text-4xl font-semibold tracking-tight">
              A better plan in three moves.
            </h2>
            <p className="mt-4 leading-7 text-slate-600">
              Whether you are looking for a ticket or building the guest list,
              Gatherly keeps the important parts moving.
            </p>
            <Link to="/events">
              <Button className="mt-6">
                Explore the calendar <ArrowRight size={16} />
              </Button>
            </Link>
          </div>
          <ol className="grid gap-4 sm:grid-cols-3">
            {[
            [
            '01',
            'Discover',
            'Use the calendar, city, and category to find what fits.'],

            [
            '02',
            'Reserve',
            'Choose tickets, pay securely, and keep your entry close.'],

            ['03', 'Arrive', 'Bring your QR ticket and step into the room.']].
            map(([number, title, copy]) =>
            <li
              key={number}
              className="rounded-2xl border border-slate-200 bg-white p-6">
              
                <span className="font-mono text-sm text-orange-600">
                  {number}
                </span>
                <h3 className="mt-7 text-lg font-semibold">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{copy}</p>
              </li>
            )}
          </ol>
        </div>
      </section>

      <section className="relative overflow-hidden bg-slate-950 py-16 text-white sm:py-20">
        <div className="absolute inset-0" aria-hidden="true">
          <ParallaxScene
            image="https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&w=1800&q=85"
            alt=""
            className="h-full"
            depth="strong" />
          
        </div>
        <div className="relative mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[1fr_0.85fr] lg:items-center">
          <div>
            <p className="text-sm font-medium text-orange-300">
              For the people making it happen
            </p>
            <h2 className="mt-2 max-w-xl text-4xl font-semibold tracking-tight sm:text-5xl">
              Your event, with a little less chaos.
            </h2>
            <p className="mt-5 max-w-xl leading-7 text-slate-200">
              Build pages, sell tickets, see what is working, and give your team
              the tools to run a memorable event day.
            </p>
            <Link to="/admin">
              <Button className="mt-7 bg-orange-500 hover:bg-orange-600">
                Open organizer workspace <ArrowRight size={16} />
              </Button>
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {[
            ['1,200+', 'events live'],
            ['35', 'cities connected'],
            ['92%', 'repeat explorers'],
            ['24/7', 'calendar access']].
            map(([stat, label]) =>
            <div
              key={label}
              className="rounded-2xl border border-white/15 bg-white/10 p-5">
              
                <p className="text-3xl font-semibold">{stat}</p>
                <p className="mt-1 text-sm text-slate-300">{label}</p>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="grid overflow-hidden rounded-3xl bg-slate-100 lg:grid-cols-2">
          <div className="p-8 sm:p-12">
            <p className="text-sm font-semibold text-orange-700">
              The Gatherly Journal
            </p>
            <h2 className="mt-3 text-4xl font-semibold tracking-tight">
              Stories from inside the rooms that stayed with us.
            </h2>
            <p className="mt-5 max-w-md leading-7 text-slate-600">
              Read our digital event magazine—part photo essay, part field
              guide, entirely about being there.
            </p>
            <Link to="/gallery">
              <Button className="mt-7">
                Read the latest issue <ArrowRight size={16} />
              </Button>
            </Link>
          </div>
          <div className="relative min-h-72">
            <ParallaxScene
              image="https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1200&q=85"
              alt="Crowd illuminated by lights at an outdoor event"
              className="absolute inset-0"
              depth="strong" />
            
          </div>
        </div>
      </section>
    </main>);

}