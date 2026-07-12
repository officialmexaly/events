import React, { useMemo, useState } from 'react';
import {
  CalendarDays,
  ChevronLeft,
  Info,
  MapPin,
  Minus,
  Plus,
  Share2,
  Users } from
'lucide-react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { CheckoutDialog } from '../components/CheckoutDialog';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { events, formatNaira } from '../data/events';
export function EventDetailPage() {
  const { eventId } = useParams();
  const event = events.find((item) => item.id === eventId);
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const total = useMemo(
    () =>
    event?.tiers.reduce(
      (sum, tier) => sum + tier.price * (quantities[tier.id] ?? 0),
      0
    ) ?? 0,
    [event, quantities]
  );
  const count = Object.values(quantities).reduce((sum, value) => sum + value, 0);
  if (!event) return <Navigate to="/" replace />;
  function changeQuantity(tierId: string, delta: number, remaining: number) {
    setQuantities((current) => ({
      ...current,
      [tierId]: Math.min(
        Math.min(8, remaining),
        Math.max(0, (current[tierId] ?? 0) + delta)
      )
    }));
  }
  return (
    <main className="pb-16">
      <div className="mx-auto max-w-7xl px-4 pt-6 sm:px-6">
        <Link
          to="/"
          className="inline-flex items-center gap-1 text-sm font-medium text-slate-500 hover:text-slate-950">
          
          <ChevronLeft size={16} /> All events
        </Link>
      </div>
      <section className="mx-auto mt-6 max-w-7xl px-4 sm:px-6">
        <div className="grid overflow-hidden rounded-3xl bg-slate-950 text-white lg:grid-cols-[1.1fr_0.9fr]">
          <img
            src={event.image}
            alt={event.imageAlt}
            className="h-72 w-full object-cover lg:h-full" />
          
          <div className="flex flex-col justify-between p-7 sm:p-10">
            <div>
              <div className="flex items-center justify-between">
                <Badge className={`${event.accent} border-0 text-white`}>
                  {event.category}
                </Badge>
                <Button
                  variant="ghost"
                  size="icon"
                  className="text-white hover:bg-white/10 hover:text-white"
                  aria-label="Share event">
                  
                  <Share2 size={18} />
                </Button>
              </div>
              <h1 className="mt-8 text-4xl font-semibold tracking-[-0.04em] sm:text-5xl">
                {event.title}
              </h1>
              <p className="mt-5 max-w-md leading-7 text-slate-300">
                {event.description}
              </p>
            </div>
            <div className="mt-9 grid gap-3 text-sm text-slate-200 sm:grid-cols-2">
              <p className="flex items-center gap-2">
                <CalendarDays size={17} className="text-orange-300" />
                {event.date} · {event.time}
              </p>
              <p className="flex items-center gap-2">
                <MapPin size={17} className="text-orange-300" />
                {event.venue}
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1fr_390px]">
        <div>
          <div className="flex items-center gap-2">
            <span className="flex size-8 items-center justify-center rounded-full bg-orange-100 text-orange-700">
              <Users size={16} />
            </span>
            <p className="text-sm font-medium">
              {event.attendees.toLocaleString()} people are going
            </p>
          </div>
          <h2 className="mt-8 text-2xl font-semibold tracking-tight">
            Choose your tickets
          </h2>
          <p className="mt-2 text-sm text-slate-500">
            General admission. Select up to 8 tickets per tier.
          </p>
          <div className="mt-6 space-y-3">
            {event.tiers.map((tier) => {
              const amount = quantities[tier.id] ?? 0;
              return (
                <div
                  key={tier.id}
                  className={`rounded-2xl border p-5 transition ${amount > 0 ? 'border-slate-950 bg-slate-50' : 'border-slate-200 bg-white'}`}>
                  
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <div className="flex flex-wrap gap-2">
                        <h3 className="font-semibold">{tier.name}</h3>
                        {tier.remaining < 40 &&
                        <Badge
                          variant="outline"
                          className="border-orange-300 bg-orange-50 text-orange-800">
                          
                            Only {tier.remaining} left
                          </Badge>
                        }
                      </div>
                      <p className="mt-1 text-sm text-slate-500">
                        {tier.description}
                      </p>
                      <p className="mt-3 font-semibold">
                        {formatNaira(tier.price)}
                      </p>
                    </div>
                    <div className="flex items-center rounded-lg border border-slate-200 bg-white">
                      <Button
                        variant="ghost"
                        size="icon"
                        disabled={amount === 0}
                        onClick={() =>
                        changeQuantity(tier.id, -1, tier.remaining)
                        }
                        aria-label={`Remove one ${tier.name} ticket`}>
                        
                        <Minus size={15} />
                      </Button>
                      <span
                        className="w-8 text-center text-sm font-semibold"
                        aria-live="polite">
                        
                        {amount}
                      </span>
                      <Button
                        variant="ghost"
                        size="icon"
                        disabled={amount >= Math.min(8, tier.remaining)}
                        onClick={() =>
                        changeQuantity(tier.id, 1, tier.remaining)
                        }
                        aria-label={`Add one ${tier.name} ticket`}>
                        
                        <Plus size={15} />
                      </Button>
                    </div>
                  </div>
                </div>);

            })}
          </div>
        </div>
        <aside className="h-fit rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:sticky lg:top-24">
          <h2 className="font-semibold">Order summary</h2>
          <div className="mt-5 space-y-3 border-b border-slate-100 pb-5 text-sm">
            {event.tiers.
            filter((tier) => quantities[tier.id]).
            map((tier) =>
            <div key={tier.id} className="flex justify-between">
                  <span className="text-slate-600">
                    {tier.name} × {quantities[tier.id]}
                  </span>
                  <span>{formatNaira(tier.price * quantities[tier.id])}</span>
                </div>
            )}
            {count === 0 &&
            <p className="text-slate-500">
                Your selected tickets will appear here.
              </p>
            }
          </div>
          <div className="mt-5 flex justify-between font-semibold">
            <span>Total</span>
            <span>{formatNaira(total)}</span>
          </div>
          <Button
            className="mt-6 w-full"
            size="lg"
            disabled={count === 0}
            onClick={() => setCheckoutOpen(true)}>
            
            Checkout · {count || 0} ticket{count === 1 ? '' : 's'}
          </Button>
          <p className="mt-4 flex gap-2 text-xs leading-5 text-slate-500">
            <Info size={14} className="mt-0.5 shrink-0" />
            Tickets are delivered instantly after payment confirmation.
          </p>
        </aside>
      </section>
      <CheckoutDialog
        event={event}
        quantity={count}
        total={total}
        open={checkoutOpen}
        onOpenChange={setCheckoutOpen} />
      
    </main>);

}