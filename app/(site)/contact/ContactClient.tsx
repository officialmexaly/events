"use client";

import { useState, type FormEvent, type ReactNode } from 'react';
import { CheckCircle2, Mail, MapPin, MessageCircle } from 'lucide-react';
import { PageHeroCarousel } from '@/components/PageHeroCarousel';
import { ScrollReveal } from '@/components/ScrollReveal';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';

const contactSlides = [
  {
    image: 'https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1400&q=85',
    alt: 'Professionals collaborating around a meeting table',
  },
  {
    image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1400&q=85',
    alt: 'Team planning a creative project together',
  },
  {
    image: 'https://images.unsplash.com/photo-1528605248644-14dd04022da1?auto=format&fit=crop&w=1400&q=85',
    alt: 'People talking in a bright studio space',
  },
];

export function ContactClient() {
  const [submitted, setSubmitted] = useState(false);
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }
  return (
    <main>
      <PageHeroCarousel
        eyebrow="Contact Gatherly"
        title="Let’s make something happen."
        description="Need help with a ticket, have an event in mind, or want to work together? We would love to hear from you."
        slides={contactSlides}
      />
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-20">
      <ScrollReveal>
      <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
        <section className="lg:pt-5">
          <div className="space-y-5">
            {[
            {
              icon: Mail,
              title: 'Email us',
              copy: 'hello@gatherly.example'
            },
            {
              icon: MessageCircle,
              title: 'Talk events',
              copy: 'For organizers and partners'
            },
            {
              icon: MapPin,
              title: 'Find us',
              copy: 'Lagos · Abuja · Everywhere'
            }].
            map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="flex items-center gap-4">
                  <span className="flex size-10 items-center justify-center rounded-xl bg-slate-100 text-slate-700">
                    <Icon size={18} />
                  </span>
                  <div>
                    <p className="font-semibold">{item.title}</p>
                    <p className="text-sm text-slate-500">{item.copy}</p>
                  </div>
                </div>);

            })}
          </div>
        </section>
        <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          {submitted ?
          <div className="flex min-h-80 flex-col items-center justify-center text-center">
              <span className="flex size-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                <CheckCircle2 size={28} />
              </span>
              <h2 className="mt-6 text-2xl font-semibold">Message received.</h2>
              <p className="mt-2 max-w-sm text-slate-500">
                Thanks for reaching out. Our team will get back to you shortly.
              </p>
              <Button
              className="mt-6"
              variant="outline"
              onClick={() => setSubmitted(false)}>

                Send another message
              </Button>
            </div> :

          <form onSubmit={handleSubmit}>
              <div>
                <h2 className="text-2xl font-semibold">How can we help?</h2>
                <p className="mt-2 text-sm text-slate-500">
                  All fields are required.
                </p>
              </div>
              <div className="mt-7 grid gap-5 sm:grid-cols-2">
                <Field label="First name">
                  <Input
                  required
                  name="firstName"
                  autoComplete="given-name"
                  placeholder="Ada" />

                </Field>
                <Field label="Last name">
                  <Input
                  required
                  name="lastName"
                  autoComplete="family-name"
                  placeholder="Okafor" />

                </Field>
                <Field label="Email" className="sm:col-span-2">
                  <Input
                  required
                  type="email"
                  name="email"
                  autoComplete="email"
                  placeholder="ada@example.com" />

                </Field>
                <Field label="I’m reaching out about" className="sm:col-span-2">
                  <select
                  name="topic"
                  className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-ring"
                  defaultValue="">

                    <option value="" disabled>
                      Select a topic
                    </option>
                    <option>Buying tickets</option>
                    <option>Hosting an event</option>
                    <option>Partnerships</option>
                    <option>Something else</option>
                  </select>
                </Field>
                <Field label="Message" className="sm:col-span-2">
                  <textarea
                  required
                  name="message"
                  rows={5}
                  placeholder="Tell us a little more…"
                  className="flex w-full resize-none rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring" />

                </Field>
              </div>
              <Button type="submit" size="lg" className="mt-7 w-full sm:w-auto">
                Send message
              </Button>
            </form>
          }
        </section>
      </div>
      </ScrollReveal>
      </div>
    </main>);

}

type FieldProps = {
  label: string;
  children: ReactNode;
  className?: string;
};

function Field({ label, children, className = '' }: FieldProps) {
  return (
    <label className={`grid gap-2 text-sm font-medium ${className}`}>
      <span>{label}</span>
      {children}
    </label>);

}
