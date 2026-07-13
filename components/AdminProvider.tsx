"use client";

import React, { useCallback, useMemo, useState, createContext, useContext } from 'react';
import { events } from '@/data/events';
export type AdminEntity =
'events' |
'ticket-types' |
'venues' |
'orders' |
'attendees' |
'promo-codes' |
'campaigns' |
'team' |
'refunds' |
'payouts' |
'reports';
export type AdminRecord = {
  id: string;
  name: string;
  subtitle: string;
  status: string;
  value: string;
  updated: string;

  // Optional richer fields consumed by the Gatherly Studio bespoke page
  // components (EventsListView, EventEditForm, AudienceCrmView,
  // SalesRevenueView, etc). The generic AdminDataTable / detail-page
  // scaffold never reads these, so they're purely additive.
  startDate?: string;
  endDate?: string;
  venueName?: string;
  capacity?: number;
  attendeeCount?: number;
  ticketPrice?: number;
  revenue?: number;
  eventName?: string;
  ticketType?: string;
  checkInStatus?: 'checked-in' | 'not-checked-in';
  email?: string;
  amount?: number;
  paymentStatus?: 'paid' | 'pending' | 'refunded';
  ticketTiersJson?: string;

  [key: string]: string | number | undefined;
};
type AdminContextValue = {
  records: Record<AdminEntity, AdminRecord[]>;
  createRecord: (
  entity: AdminEntity,
  record: Omit<AdminRecord, 'id' | 'updated'>)
  => string;
  updateRecord: (
  entity: AdminEntity,
  id: string,
  patch: Partial<AdminRecord>)
  => void;
  deleteRecord: (entity: AdminEntity, id: string) => void;
};
const AdminContext = createContext<AdminContextValue | null>(null);
const seed: Record<AdminEntity, AdminRecord[]> = {
  events: events.slice(0, 20).map((event, index) => {
    const ticketPrice = event.tiers[0]?.price ?? 0;
    const capacity = event.attendees + event.tiers.reduce((sum, tier) => sum + tier.remaining, 0);
    const revenue = event.tiers.reduce(
      (sum, tier) => sum + tier.price * Math.max(capacity - tier.remaining, 0),
      0
    );
    return {
      id: event.id,
      name: event.title,
      subtitle: `${event.date} · ${event.location}`,
      status: index % 5 === 0 ? 'Draft' : 'Published',
      value: `${120 + index * 43} sold`,
      updated: 'Today',
      category: event.category,
      venue: event.venue,
      date: event.date,
      startDate: event.date,
      endDate: event.date,
      venueName: `${event.venue}, ${event.location}`,
      capacity,
      attendeeCount: event.attendees,
      ticketPrice,
      revenue,
      ticketTiersJson: JSON.stringify(event.tiers)
    };
  }),
  'ticket-types': [
  {
    id: 'ticket-standard',
    name: 'Standard admission',
    subtitle: 'Lagos Creative Week',
    status: 'On sale',
    value: '₦12,000',
    updated: 'Today',
    inventory: '160'
  },
  {
    id: 'ticket-studio',
    name: 'Studio pass',
    subtitle: 'Lagos Creative Week',
    status: 'On sale',
    value: '₦25,000',
    updated: 'Today',
    inventory: '18'
  }],

  venues: [
  {
    id: 'venue-art-house',
    name: 'The Art House, Ikoyi',
    subtitle: 'Lagos · 1,500 capacity',
    status: 'Active',
    value: '12 events',
    updated: 'Yesterday',
    contact: 'hello@arthouse.example'
  },
  {
    id: 'venue-pavilion',
    name: 'The Pavilion, Wuse II',
    subtitle: 'Abuja · 800 capacity',
    status: 'Active',
    value: '8 events',
    updated: 'Yesterday',
    contact: 'events@pavilion.example'
  }],

  orders: [
  {
    id: 'GTH-84WQ9',
    name: 'Ada Okafor',
    subtitle: 'Lagos Creative Week · 2 tickets',
    status: 'Paid',
    value: '₦24,000',
    updated: '4 mins ago',
    email: 'ada@example.com',
    eventName: 'Lagos Creative Week',
    ticketType: 'Standard admission',
    amount: 24000,
    paymentStatus: 'paid'
  },
  {
    id: 'GTH-34MB2',
    name: 'Tunde Balogun',
    subtitle: "Product Lab '25 · 1 ticket",
    status: 'Paid',
    value: '₦30,000',
    updated: '18 mins ago',
    email: 'tunde@example.com',
    eventName: "Product Lab '25",
    ticketType: 'Studio pass',
    amount: 30000,
    paymentStatus: 'paid'
  },
  {
    id: 'GTH-19KD4',
    name: 'Ngozi Adeyemi',
    subtitle: 'Sunday Sounds · 3 tickets',
    status: 'Pending',
    value: '₦18,000',
    updated: '2 mins ago',
    email: 'ngozi@example.com',
    eventName: 'Sunday Sounds',
    ticketType: 'General admission',
    amount: 18000,
    paymentStatus: 'pending'
  },
  {
    id: 'GTH-77QW1',
    name: 'Ifeoma Nwosu',
    subtitle: 'Lagos Creative Week · 1 ticket',
    status: 'Refunded',
    value: '₦12,000',
    updated: '1 hr ago',
    email: 'ifeoma@example.com',
    eventName: 'Lagos Creative Week',
    ticketType: 'Standard admission',
    amount: 12000,
    paymentStatus: 'refunded'
  }],

  attendees: [
  {
    id: 'att-maya',
    name: 'Maya Okafor',
    subtitle: 'maya.okafor@example.com · Studio pass',
    status: 'Checked in',
    value: 'Lagos Creative Week',
    updated: 'Today',
    company: 'Canvas Studio',
    email: 'maya.okafor@example.com',
    eventName: 'Lagos Creative Week',
    ticketType: 'Studio pass',
    checkInStatus: 'checked-in'
  },
  {
    id: 'att-amara',
    name: 'Amara Eze',
    subtitle: 'amara.eze@example.com · Standard',
    status: 'Registered',
    value: 'Lagos Creative Week',
    updated: 'Today',
    company: 'Independent',
    email: 'amara.eze@example.com',
    eventName: 'Lagos Creative Week',
    ticketType: 'Standard admission',
    checkInStatus: 'not-checked-in'
  },
  {
    id: 'att-tunde',
    name: 'Tunde Balogun',
    subtitle: 'tunde.balogun@example.com · VIP pass',
    status: 'Checked in',
    value: "Product Lab '25",
    updated: 'Today',
    company: 'Balogun & Co',
    email: 'tunde.balogun@example.com',
    eventName: "Product Lab '25",
    ticketType: 'VIP pass',
    checkInStatus: 'checked-in'
  },
  {
    id: 'att-ngozi',
    name: 'Ngozi Adeyemi',
    subtitle: 'ngozi.adeyemi@example.com · General',
    status: 'Registered',
    value: 'Sunday Sounds',
    updated: 'Yesterday',
    company: 'Independent',
    email: 'ngozi.adeyemi@example.com',
    eventName: 'Sunday Sounds',
    ticketType: 'General admission',
    checkInStatus: 'not-checked-in'
  }],

  'promo-codes': [
  {
    id: 'promo-FRIENDS',
    name: 'FRIENDS20',
    subtitle: '20% off · Lagos Creative Week',
    status: 'Active',
    value: '63 uses',
    updated: 'Today',
    limit: '100'
  },
  {
    id: 'promo-EARLY',
    name: 'EARLYBIRD',
    subtitle: '₦2,000 off · All events',
    status: 'Scheduled',
    value: '0 uses',
    updated: 'Yesterday',
    limit: '250'
  }],

  campaigns: [
  {
    id: 'camp-weekend',
    name: 'Your weekend starts here',
    subtitle: 'Email · 14,240 recipients',
    status: 'Sent',
    value: '42% open',
    updated: 'Today'
  },
  {
    id: 'camp-product',
    name: 'Product Lab last call',
    subtitle: 'Email · 3,400 recipients',
    status: 'Draft',
    value: '—',
    updated: 'Yesterday'
  }],

  team: [
  {
    id: 'team-ada',
    name: 'Ada Okafor',
    subtitle: 'ada@gatherly.example',
    status: 'Owner',
    value: 'Full access',
    updated: 'Today'
  },
  {
    id: 'team-maya',
    name: 'Maya Okafor',
    subtitle: 'maya@gatherly.example',
    status: 'Event manager',
    value: 'Operations',
    updated: 'Yesterday'
  }],

  refunds: [
  {
    id: 'refund-001',
    name: 'Order GTH-0021',
    subtitle: 'Customer request · Sunday Sounds',
    status: 'Pending',
    value: '₦7,500',
    updated: 'Today'
  }],

  payouts: [
  {
    id: 'payout-aug',
    name: 'August event earnings',
    subtitle: 'Paystack settlement',
    status: 'Processing',
    value: '₦1,840,000',
    updated: 'Today'
  }],

  reports: [
  {
    id: 'report-sales',
    name: 'Sales performance',
    subtitle: 'Last 30 days',
    status: 'Ready',
    value: '12 insights',
    updated: 'Today'
  }]

};
export function AdminProvider({ children }: {children: React.ReactNode;}) {
  const [records, setRecords] = useState(seed);

  // Stable identities (empty deps — these only ever use the functional form
  // of setRecords, never closing over `records` directly) so consumers that
  // depend on these functions (e.g. a useEffect dependency array) don't see a
  // new reference — and re-fire — every time any record changes anywhere.
  const createRecord = useCallback<AdminContextValue['createRecord']>((entity, record) => {
    const id = `${entity}-${Date.now()}`;
    setRecords((current) => ({
      ...current,
      [entity]: [
        {
          ...record,
          id,
          updated: 'Just now'
        },
        ...current[entity]
      ]
    }));
    return id;
  }, []);

  const updateRecord = useCallback<AdminContextValue['updateRecord']>((entity, id, patch) => {
    setRecords((current) => ({
      ...current,
      [entity]: current[entity].map((record) =>
        record.id === id ?
        {
          ...record,
          ...patch,
          updated: 'Just now'
        } :
        record
      )
    }));
  }, []);

  const deleteRecord = useCallback<AdminContextValue['deleteRecord']>((entity, id) => {
    setRecords((current) => ({
      ...current,
      [entity]: current[entity].filter((record) => record.id !== id)
    }));
  }, []);

  const value = useMemo<AdminContextValue>(
    () => ({ records, createRecord, updateRecord, deleteRecord }),
    [records, createRecord, updateRecord, deleteRecord]
  );
  return <AdminContext.Provider value={value}>{children}</AdminContext.Provider>;
}
export function useAdminData() {
  const value = useContext(AdminContext);
  if (!value) throw new Error('useAdminData must be used within AdminProvider');
  return value;
}
