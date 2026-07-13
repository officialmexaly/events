"use client";

import { useMemo, useState } from 'react';
import { ArrowRight, CalendarCheck2, Handshake, Sparkles } from 'lucide-react';
import Link from 'next/link';
import { ParallaxScene } from '@/components/ParallaxScene';
import { CountUp } from '@/components/CountUp';
import { EventCarousel } from '@/components/EventCarousel';
import { EventCard } from '@/components/EventCard';
import { HeroCarousel } from '@/components/HeroCarousel';
import { ScrollReveal, type RevealVariant } from '@/components/ScrollReveal';
import { Stagger, StaggerItem } from '@/components/Stagger';
import { Button } from '@/components/ui/Button';
import { EventCategory, events } from '@/data/events';
import { useScreenInit } from '@/lib/useScreenInit';

const categoryOrder: EventCategory[] = [
'Music',
'Technology',
'Food & Drink',
'Arts',
'Wellness',
'Business'];

const carouselVariants: RevealVariant[] = ['fade-up', 'zoom-in', 'slide-left'];

export function HomeClient() {
  const screenInit = useScreenInit() as {
    query?: string;
  };
  const [query, setQuery] = useState(screenInit.query ?? '');
  const [location, setLocation] = useState('all');
  const heroSlides = useMemo(() => events.slice(0, 4), []);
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
      <HeroCarousel slides={heroSlides} onScrollToFeed={scrollToFeed} />


      <section
        id="discover-feed"
        className="mx-auto max-w-7xl px-4 py-14 sm:px-6">

        <ScrollReveal>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-sm font-medium text-orange-600">
                Start somewhere good
              </p>
              <h2 className="mt-1 text-3xl font-semibold tracking-tight">
                New on your radar.
              </h2>
            </div>
            <Link href="/events">
              <Button variant="outline">
                Browse all events <ArrowRight size={16} />
              </Button>
            </Link>
          </div>
        </ScrollReveal>
        <Stagger className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {suggestions.map((event) =>
          <StaggerItem key={event.id} variant="zoom-in">
            <EventCard event={event} />
          </StaggerItem>
          )}
        </Stagger>
      </section>

      {categoryOrder.map((category, index) =>
      <ScrollReveal
        key={category}
        variant={carouselVariants[index % carouselVariants.length]}>

        <EventCarousel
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

      </ScrollReveal>
      )}

      <section className="bg-orange-50 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <ScrollReveal variant="slide-right">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-orange-700">
                Why Gatherly
              </p>
              <h2 className="mt-2 text-4xl font-semibold tracking-tight">
                A calendar that gives more back.
              </h2>
              <p className="mt-4 leading-7 text-slate-600">
                Less searching. Better plans. A smarter way to support the
                people making culture happen around you.
              </p>
            </div>
          </ScrollReveal>
          <Stagger className="mt-10 grid gap-5 md:grid-cols-3">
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
                <StaggerItem key={item.title} variant="zoom-in">
                  <article className="rounded-2xl bg-white p-6">
                    <span className="flex size-11 items-center justify-center rounded-xl bg-orange-100 text-orange-700">
                      <Icon size={20} />
                    </span>
                    <h3 className="mt-5 font-semibold">{item.title}</h3>
                    <p className="mt-2 leading-7 text-slate-600">
                      {item.copy}
                    </p>
                  </article>
                </StaggerItem>);

            })}
          </Stagger>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
          <ScrollReveal variant="slide-right">
          <div>
            <p className="text-sm font-medium text-orange-600">How it works</p>
            <h2 className="mt-2 text-4xl font-semibold tracking-tight">
              A better plan in three moves.
            </h2>
            <p className="mt-4 leading-7 text-slate-600">
              Whether you are looking for a ticket or building the guest list,
              Gatherly keeps the important parts moving.
            </p>
            <Link href="/events">
              <Button className="mt-6">
                Explore the calendar <ArrowRight size={16} />
              </Button>
            </Link>
          </div>
          </ScrollReveal>
          <Stagger className="grid gap-4 sm:grid-cols-3" tag="ol">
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
            <StaggerItem key={number} tag="li" className="rounded-2xl border border-slate-200 bg-white p-6">
                <span className="font-mono text-sm text-orange-600">
                  {number}
                </span>
                <h3 className="mt-7 text-lg font-semibold">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{copy}</p>
              </StaggerItem>
            )}
          </Stagger>
        </div>
      </section>

      <ScrollReveal variant="fade">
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
            <Link href="/admin">
              <Button className="mt-7 bg-orange-500 hover:bg-orange-600">
                Open organizer workspace <ArrowRight size={16} />
              </Button>
            </Link>
          </div>
          <Stagger className="grid grid-cols-2 gap-3">
            {[
            { value: 1200, suffix: '+', label: 'events live' },
            { value: 35, suffix: '', label: 'cities connected' },
            { value: 92, suffix: '%', label: 'repeat explorers' },
            { value: null, static: '24/7', label: 'calendar access' }].
            map((stat) =>
            <StaggerItem key={stat.label} variant="zoom-in">
                <div className="rounded-2xl border border-white/15 bg-white/10 p-5">
                  <p className="text-3xl font-semibold">
                    {stat.value !== null ?
                  <CountUp value={stat.value} suffix={stat.suffix} /> :

                  stat.static}
                  </p>
                  <p className="mt-1 text-sm text-slate-300">{stat.label}</p>
                </div>
              </StaggerItem>
            )}
          </Stagger>
        </div>
      </section>
      </ScrollReveal>

      <ScrollReveal variant="zoom-out">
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
            <Link href="/gallery">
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
      </ScrollReveal>
    </main>);

}
