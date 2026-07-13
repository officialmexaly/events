import type { Metadata } from 'next';
import {
  ArrowRight,
  HeartHandshake,
  MapPinned,
  Sparkles,
  UsersRound } from
'lucide-react';
import Link from 'next/link';
import { PageHeroCarousel } from '@/components/PageHeroCarousel';
import { ScrollReveal } from '@/components/ScrollReveal';
import { Button } from '@/components/ui/Button';

export const metadata: Metadata = {
  title: 'About — Gatherly',
  description:
    'Gatherly is a home for the experiences that make a city feel alive — and the people bold enough to host them.'
};

const values = [
{
  icon: Sparkles,
  title: 'Curated, not crowded',
  copy: 'We bring clarity to a crowded calendar, so every plan starts with a point of view.'
},
{
  icon: HeartHandshake,
  title: 'Built for connection',
  copy: 'The goal is never just a ticket. It is the conversation, new perspective, or friend you take home.'
},
{
  icon: MapPinned,
  title: 'Local at heart',
  copy: 'We celebrate the communities making culture happen in cities large, small, and in between.'
}];

const timeline = [
{
  year: '2022',
  title: 'A better invitation',
  copy: 'Gatherly began as a simple question: what if finding a good event felt as thoughtful as being invited to one?'
},
{
  year: '2023',
  title: 'The first rooms',
  copy: 'We partnered with independent organizers to make discovery, ticketing, and event-day operations feel connected.'
},
{
  year: '2024',
  title: 'Across the country',
  copy: 'New communities joined the calendar, creating a wider home for music, ideas, food, art, and wellness.'
},
{
  year: 'Now',
  title: 'More reasons to show up',
  copy: 'Today, Gatherly helps people find the experiences that stay with them—and gives organizers the tools to make them happen.'
}];

const aboutSlides = [
  {
    image: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1400&q=85',
    alt: 'Friends smiling together at an event',
  },
  {
    image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=1400&q=85',
    alt: 'A crowd enjoying a live cultural event',
  },
  {
    image: 'https://images.unsplash.com/photo-1545239351-1141bd82e8a6?auto=format&fit=crop&w=1400&q=85',
    alt: 'People gathered in a creative studio',
  },
];

export default function AboutPage() {
  return (
    <main>
      <PageHeroCarousel
        eyebrow="About Gatherly"
        title="A better way to be where things are happening."
        description="Gatherly is a home for the experiences that make a city feel alive—and the people bold enough to host them."
        slides={aboutSlides}
      />

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24">
        <ScrollReveal>
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="text-sm font-medium text-orange-600">
              What we believe
            </p>
            <h2 className="mt-2 text-4xl font-semibold tracking-tight">
              Great events leave a mark.
            </h2>
            <p className="mt-5 leading-8 text-slate-600">
              They remind us that the best stories rarely begin alone. That is
              why we make it easier to discover, book, and run experiences that
              bring a little more life into the everyday.
            </p>
            <div className="mt-8 flex items-center gap-3 rounded-2xl bg-orange-50 p-5">
              <span className="flex size-10 items-center justify-center rounded-xl bg-orange-100 text-orange-700">
                <UsersRound size={19} />
              </span>
              <p className="text-sm leading-6 text-slate-700">
                We are building for curious guests, ambitious hosts, and the
                communities between them.
              </p>
            </div>
          </div>
          <div className="grid gap-5 sm:grid-cols-3">
            {[
            ['1,200+', 'events on the calendar'],
            ['35', 'cities connected'],
            ['1', 'shared reason to show up']].
            map(([value, label]) =>
            <article
              key={label}
              className="rounded-2xl border border-slate-200 bg-white p-6">

                <p className="text-3xl font-semibold tracking-tight">{value}</p>
                <p className="mt-2 text-sm leading-6 text-slate-500">{label}</p>
              </article>
            )}
          </div>
        </div>
        </ScrollReveal>

        <ScrollReveal>
        <div className="mt-16">
          <p className="text-sm font-medium text-orange-600">Our story</p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight">
            How the calendar grew.
          </h2>
          <ol className="mt-10 border-l border-slate-200 pl-7 sm:ml-3 sm:pl-10">
            {timeline.map((item) =>
            <li key={item.year} className="relative pb-10 last:pb-0">
                <span
                className="absolute -left-[35px] top-1 flex size-4 rounded-full border-4 border-stone-50 bg-orange-500 sm:-left-[47px]"
                aria-hidden="true" />

                <div className="grid gap-2 sm:grid-cols-[100px_1fr] sm:gap-7">
                  <p className="font-mono text-sm font-semibold text-orange-700">
                    {item.year}
                  </p>
                  <div>
                    <h3 className="text-xl font-semibold">{item.title}</h3>
                    <p className="mt-2 max-w-2xl leading-7 text-slate-600">
                      {item.copy}
                    </p>
                  </div>
                </div>
              </li>
            )}
          </ol>
        </div>
        </ScrollReveal>

        <ScrollReveal>
        <div className="mt-16 grid gap-5 md:grid-cols-3">
          {values.map((value) => {
            const Icon = value.icon;
            return (
              <article
                key={value.title}
                className="rounded-2xl border border-slate-200 bg-white p-6">

                <span className="flex size-11 items-center justify-center rounded-xl bg-orange-100 text-orange-700">
                  <Icon size={20} />
                </span>
                <h3 className="mt-6 text-lg font-semibold">{value.title}</h3>
                <p className="mt-2 leading-7 text-slate-600">{value.copy}</p>
              </article>);

          })}
        </div>
        </ScrollReveal>

        <ScrollReveal>
        <div className="mt-16 flex flex-col justify-between gap-6 rounded-3xl bg-orange-100 p-8 sm:flex-row sm:items-center sm:p-10">
          <div>
            <h2 className="text-2xl font-semibold">
              Have something worth gathering for?
            </h2>
            <p className="mt-2 text-slate-600">
              Build an event people will be talking about on Monday.
            </p>
          </div>
          <Link href="/contact">
            <Button className="bg-slate-950">
              Talk to our team <ArrowRight size={16} />
            </Button>
          </Link>
        </div>
        </ScrollReveal>
      </section>
    </main>);

}
