"use client";

import React, { useState } from 'react';
import {
  CheckCircle2,
  CreditCard,
  Landmark,
  LockKeyhole,
  Smartphone } from
'lucide-react';
import { useRouter } from 'next/navigation';
import { Event, formatNaira } from '@/data/events';
import { Button } from '@/components/ui/Button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle } from
'@/components/ui/Dialog';
import { Input } from '@/components/ui/Input';
type CheckoutDialogProps = {
  event: Event;
  quantity: number;
  total: number;
  open: boolean;
  onOpenChange: (open: boolean) => void;
};
const paymentOptions = [
{
  id: 'card',
  label: 'Card',
  description: 'Visa, Mastercard & Verve',
  icon: CreditCard
},
{
  id: 'ussd',
  label: 'USSD',
  description: 'Pay directly from your bank',
  icon: Smartphone
},
{
  id: 'bank',
  label: 'Bank transfer',
  description: 'Instant bank payment',
  icon: Landmark
}];

export function CheckoutDialog({
  event,
  quantity,
  total,
  open,
  onOpenChange
}: CheckoutDialogProps) {
  const router = useRouter();
  const [method, setMethod] = useState('card');
  const [isPaying, setIsPaying] = useState(false);
  function completePayment() {
    setIsPaying(true);
    window.setTimeout(() => {
      onOpenChange(false);
      const params = new URLSearchParams({
        eventId: event.id,
        quantity: String(quantity),
        total: String(total)
      });
      router.push(`/confirmation?${params.toString()}`);
      setIsPaying(false);
    }, 900);
  }
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[92vh] overflow-y-auto sm:max-w-xl">
        <DialogHeader>
          <div className="mb-2 flex size-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
            <LockKeyhole size={19} />
          </div>
          <DialogTitle>Secure checkout</DialogTitle>
          <DialogDescription>
            Complete your booking with Paystack. This is a safe prototype
            handoff—no payment details are collected here.
          </DialogDescription>
        </DialogHeader>
        <div className="mt-2 rounded-xl bg-slate-50 p-4 text-sm">
          <div className="flex justify-between gap-4 font-medium">
            <span>{event.title}</span>
            <span>{formatNaira(total)}</span>
          </div>
          <p className="mt-1 text-slate-500">
            {quantity} ticket{quantity !== 1 ? 's' : ''} · {event.date}
          </p>
        </div>
        <fieldset className="mt-5">
          <legend className="mb-3 text-sm font-semibold">
            Choose a payment method
          </legend>
          <div className="grid gap-2 sm:grid-cols-3">
            {paymentOptions.map((option) => {
              const Icon = option.icon;
              const selected = option.id === method;
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setMethod(option.id)}
                  className={`rounded-xl border p-3 text-left transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 ${selected ? 'border-slate-950 bg-slate-950 text-white' : 'border-slate-200 bg-white hover:border-slate-400'}`}>

                  <Icon size={18} />
                  <p className="mt-3 text-sm font-semibold">{option.label}</p>
                  <p
                    className={`mt-1 text-xs ${selected ? 'text-slate-300' : 'text-slate-500'}`}>

                    {option.description}
                  </p>
                </button>);

            })}
          </div>
        </fieldset>
        {method === 'card' &&
        <div className="mt-5 space-y-3">
            <Input aria-label="Cardholder name" placeholder="Name on card" />
            <Input
            aria-label="Card number"
            placeholder="Card number"
            inputMode="numeric" />

            <div className="grid grid-cols-2 gap-3">
              <Input aria-label="Expiry date" placeholder="MM / YY" />
              <Input aria-label="CVV" placeholder="CVV" inputMode="numeric" />
            </div>
          </div>
        }
        {method !== 'card' &&
        <div className="mt-5 rounded-xl bg-slate-50 p-4 text-sm text-slate-600">
            You’ll continue to your bank’s secure{' '}
            {method === 'ussd' ? 'USSD' : 'transfer'} flow through Paystack.
          </div>
        }
        <div className="mt-5 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs leading-5 text-amber-900">
          <strong>Prototype mode.</strong> In production, a server creates the
          Paystack transaction and verifies the callback via a signed webhook
          before issuing tickets.
        </div>
        <Button
          className="mt-5 w-full bg-emerald-600 hover:bg-emerald-700"
          size="lg"
          onClick={completePayment}
          disabled={isPaying}>

          {isPaying ?
          'Confirming payment…' :
          `Pay ${formatNaira(total)} with Paystack`}
        </Button>
        <p className="flex items-center justify-center gap-1.5 text-xs text-slate-500">
          <CheckCircle2 size={13} /> Secured by Paystack
        </p>
      </DialogContent>
    </Dialog>);

}
