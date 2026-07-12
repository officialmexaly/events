"use client";

import React, { useMemo, useState, createContext, useContext } from 'react';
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
  [key: string]: string;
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
  events: events.slice(0, 20).map((event, index) => ({
    id: event.id,
    name: event.title,
    subtitle: `${event.date} · ${event.location}`,
    status: index % 5 === 0 ? 'Draft' : 'Published',
    value: `${120 + index * 43} sold`,
    updated: 'Today',
    category: event.category,
    venue: event.venue,
    date: event.date
  })),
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
    email: 'ada@example.com'
  },
  {
    id: 'GTH-34MB2',
    name: 'Tunde Balogun',
    subtitle: "Product Lab '25 · 1 ticket",
    status: 'Paid',
    value: '₦30,000',
    updated: '18 mins ago',
    email: 'tunde@example.com'
  }],

  attendees: [
  {
    id: 'att-maya',
    name: 'Maya Okafor',
    subtitle: 'maya.okafor@example.com · Studio pass',
    status: 'Checked in',
    value: 'Lagos Creative Week',
    updated: 'Today',
    company: 'Canvas Studio'
  },
  {
    id: 'att-amara',
    name: 'Amara Eze',
    subtitle: 'amara.eze@example.com · Standard',
    status: 'Registered',
    value: 'Lagos Creative Week',
    updated: 'Today',
    company: 'Independent'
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
  const value = useMemo<AdminContextValue>(
    () => ({
      records,
      createRecord(entity, record) {
        const id = `${entity}-${Date.now()}`;
        setRecords((current) => ({
          ...current,
          [entity]: [
          {
            ...record,
            id,
            updated: 'Just now'
          },
          ...current[entity]]

        }));
        return id;
      },
      updateRecord(entity, id, patch) {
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
      },
      deleteRecord(entity, id) {
        setRecords((current) => ({
          ...current,
          [entity]: current[entity].filter((record) => record.id !== id)
        }));
      }
    }),
    [records]
  );
  return <AdminContext.Provider value={value}>{children}</AdminContext.Provider>;
}
export function useAdminData() {
  const value = useContext(AdminContext);
  if (!value) throw new Error('useAdminData must be used within AdminProvider');
  return value;
}
