import {
  BarChart3,
  Building2,
  CalendarDays,
  ClipboardCheck,
  CircleDollarSign,
  FileBarChart,
  LayoutDashboard,
  Megaphone,
  Percent,
  ReceiptText,
  Settings,
  Ticket,
  Undo2,
  Users,
  type LucideIcon } from
'lucide-react';
import { AdminEntity, type AdminRecord } from '@/components/AdminProvider';

export type AdminNavItem = {
  label: string;
  to: string;
  icon: typeof LayoutDashboard;
  entity?: AdminEntity;
  end?: boolean;
};

export const adminGroups: Array<{label: string;items: AdminNavItem[];}> = [
{
  label: 'Overview',
  items: [
  { label: 'Dashboard', to: '/admin', icon: LayoutDashboard, end: true }]

},
{
  label: 'Event operations',
  items: [
  {
    label: 'Events',
    to: '/admin/events',
    icon: CalendarDays,
    entity: 'events'
  },
  {
    label: 'Ticket types',
    to: '/admin/ticket-types',
    icon: Ticket,
    entity: 'ticket-types'
  },
  {
    label: 'Venues',
    to: '/admin/venues',
    icon: Building2,
    entity: 'venues'
  }]

},
{
  label: 'Sales',
  items: [
  {
    label: 'Orders',
    to: '/admin/orders',
    icon: ReceiptText,
    entity: 'orders'
  },
  {
    label: 'Refunds',
    to: '/admin/refunds',
    icon: Undo2,
    entity: 'refunds'
  },
  {
    label: 'Payouts',
    to: '/admin/payouts',
    icon: CircleDollarSign,
    entity: 'payouts'
  }]

},
{
  label: 'Audience',
  items: [
  {
    label: 'Attendees',
    to: '/admin/attendees',
    icon: Users,
    entity: 'attendees'
  },
  {
    label: 'Check-in',
    to: '/admin/check-in',
    icon: ClipboardCheck,
    entity: 'attendees'
  }]

},
{
  label: 'Growth',
  items: [
  {
    label: 'Promo codes',
    to: '/admin/promo-codes',
    icon: Percent,
    entity: 'promo-codes'
  },
  {
    label: 'Campaigns',
    to: '/admin/campaigns',
    icon: Megaphone,
    entity: 'campaigns'
  }]

},
{
  label: 'Insights',
  items: [
  {
    label: 'Analytics',
    to: '/admin/analytics',
    icon: BarChart3,
    entity: 'reports'
  },
  {
    label: 'Reports',
    to: '/admin/reports',
    icon: FileBarChart,
    entity: 'reports'
  }]

},
{
  label: 'Workspace',
  items: [
  { label: 'Team & settings', to: '/admin/workspace', icon: Settings }]

}];


export const entityMeta: Record<
  AdminEntity,
  {singular: string;plural: string;description: string;}> =
{
  events: {
    singular: 'event',
    plural: 'Events',
    description: 'Plan, publish, and monitor every experience.'
  },
  'ticket-types': {
    singular: 'ticket type',
    plural: 'Ticket types',
    description: 'Manage pricing, inventory, access, and availability.'
  },
  venues: {
    singular: 'venue',
    plural: 'Venues',
    description:
    'Keep locations, capacities, contacts, and event details organized.'
  },
  orders: {
    singular: 'order',
    plural: 'Orders',
    description:
    'Review payments, ticket delivery, and customer order details.'
  },
  attendees: {
    singular: 'attendee',
    plural: 'Attendees',
    description: 'Manage guest records, tickets, and arrival status.'
  },
  'promo-codes': {
    singular: 'promo code',
    plural: 'Promo codes',
    description: 'Create offers and understand which incentives convert.'
  },
  campaigns: {
    singular: 'campaign',
    plural: 'Campaigns',
    description: 'Coordinate messages and measure audience response.'
  },
  team: {
    singular: 'team member',
    plural: 'Team',
    description: 'Give your collaborators the right level of access.'
  },
  refunds: {
    singular: 'refund',
    plural: 'Refunds',
    description: 'Review refund requests and customer support decisions.'
  },
  payouts: {
    singular: 'payout',
    plural: 'Payouts',
    description: 'Track balances and settlements for your event business.'
  },
  reports: {
    singular: 'report',
    plural: 'Reports',
    description: 'Review the metrics that guide your next decision.'
  }
};

/**
 * A "single" connection resolves to at most one related record (e.g. the
 * one event a ticket type belongs to) — it links straight to that record's
 * own edit page, so it never depends on a target list page's query-param
 * filtering. A "list" connection can resolve to many records (e.g. all the
 * orders for a ticket type) — it shows a count and navigates to the target
 * entity's list page pre-filtered via `queryParam` (whichever query param
 * that specific list page actually reads: AdminDataTable/EventsListView/
 * AudienceCrmView read `q`, SalesRevenueView reads `event`).
 */
export type ConnectionSpec =
  | {
      mode: 'single';
      icon: LucideIcon;
      label: string;
      targetEntity: AdminEntity;
      find: (record: AdminRecord, targets: AdminRecord[]) => AdminRecord | undefined;
      emptyMessage: string;
    }
  | {
      mode: 'list';
      icon: LucideIcon;
      label: string;
      targetEntity: AdminEntity;
      match: (record: AdminRecord, target: AdminRecord) => boolean;
      query: (record: AdminRecord) => string;
      queryParam: 'q' | 'event';
    };

/**
 * Real cross-entity relationships for the generic RecordEditForm's
 * Dashboard "Connections" section, one entry per entity that has at least
 * one genuine linking field in the seed data (see AdminProvider.tsx).
 * `campaigns` has no real linking field, so it has no entry here rather
 * than a fabricated one.
 */
export const entityConnections: Partial<Record<AdminEntity, ConnectionSpec[]>> = {
  venues: [
    {
      mode: 'list',
      icon: CalendarDays,
      label: 'Events',
      targetEntity: 'events',
      match: (record, target) =>
        Boolean(target.venueName && target.venueName.includes(record.name.split(',')[0].trim())),
      query: (record) => record.name.split(',')[0].trim(),
      queryParam: 'q'
    }
  ],
  'ticket-types': [
    {
      mode: 'single',
      icon: CalendarDays,
      label: 'Event',
      targetEntity: 'events',
      find: (record, targets) => targets.find((target) => target.name === record.subtitle),
      emptyMessage: 'No event linked yet.'
    },
    {
      mode: 'list',
      icon: ReceiptText,
      label: 'Orders',
      targetEntity: 'orders',
      match: (record, target) => target.ticketType === record.name,
      // Orders' list page only understands event-scoping (?event=), so this
      // is scoped to the ticket type's event — a real, if slightly broader,
      // filter rather than an exact ticket-type match.
      query: (record) => record.subtitle,
      queryParam: 'event'
    },
    {
      mode: 'list',
      icon: Users,
      label: 'Attendees',
      targetEntity: 'attendees',
      match: (record, target) => target.ticketType === record.name,
      query: (record) => record.name,
      queryParam: 'q'
    }
  ],
  orders: [
    {
      mode: 'single',
      icon: CalendarDays,
      label: 'Event',
      targetEntity: 'events',
      find: (record, targets) => targets.find((target) => target.name === record.eventName),
      emptyMessage: 'No event linked yet.'
    },
    {
      mode: 'single',
      icon: Ticket,
      label: 'Ticket Type',
      targetEntity: 'ticket-types',
      find: (record, targets) => targets.find((target) => target.name === record.ticketType),
      emptyMessage: 'No ticket type linked yet.'
    },
    {
      mode: 'list',
      icon: Users,
      label: 'Attendees',
      targetEntity: 'attendees',
      // Matched on the (event, ticket type) pair rather than email — the
      // order/attendee seed data uses different email formats for the
      // same person, so email never matches.
      match: (record, target) => target.eventName === record.eventName && target.ticketType === record.ticketType,
      query: (record) => String(record.eventName ?? ''),
      queryParam: 'q'
    }
  ],
  attendees: [
    {
      mode: 'single',
      icon: CalendarDays,
      label: 'Event',
      targetEntity: 'events',
      find: (record, targets) => targets.find((target) => target.name === record.eventName),
      emptyMessage: 'No event linked yet.'
    },
    {
      mode: 'single',
      icon: Ticket,
      label: 'Ticket Type',
      targetEntity: 'ticket-types',
      find: (record, targets) => targets.find((target) => target.name === record.ticketType),
      emptyMessage: 'No ticket type linked yet.'
    },
    {
      mode: 'list',
      icon: ReceiptText,
      label: 'Orders',
      targetEntity: 'orders',
      match: (record, target) => target.eventName === record.eventName && target.ticketType === record.ticketType,
      query: (record) => String(record.eventName ?? ''),
      queryParam: 'event'
    }
  ],
  'promo-codes': [
    {
      mode: 'single',
      icon: CalendarDays,
      label: 'Event',
      targetEntity: 'events',
      // subtitle is "20% off · Lagos Creative Week" (or "· All events" for
      // codes that apply everywhere, which intentionally never resolves to
      // a specific event here).
      find: (record, targets) => {
        const eventName = record.subtitle.split('·')[1]?.trim();
        if (!eventName || eventName === 'All events') return undefined;
        return targets.find((target) => target.name === eventName);
      },
      emptyMessage: 'Applies to all events.'
    }
  ],
  refunds: [
    {
      mode: 'single',
      icon: CalendarDays,
      label: 'Event',
      targetEntity: 'events',
      // subtitle is "Customer request · Sunday Sounds".
      find: (record, targets) => {
        const eventName = record.subtitle.split('·')[1]?.trim();
        if (!eventName) return undefined;
        return targets.find((target) => target.name === eventName);
      },
      emptyMessage: 'No event linked yet.'
    },
    {
      mode: 'single',
      icon: ReceiptText,
      label: 'Order',
      targetEntity: 'orders',
      // name embeds the order id, e.g. "Order GTH-0021" — note this won't
      // resolve in the current prototype seed data (the seeded refund's
      // embedded id doesn't correspond to a real seeded order), which is
      // expected/honest rather than a bug to paper over.
      find: (record, targets) => {
        const orderId = record.name.match(/Order\s+(\S+)/)?.[1];
        if (!orderId) return undefined;
        return targets.find((target) => target.id === orderId);
      },
      emptyMessage: 'No order linked yet.'
    }
  ]
};

export function getEntityFromPath(pathname: string): AdminEntity | null {
  const match = Object.entries(entityMeta).find(([entity]) =>
  pathname.includes(`/admin/${entity}`)
  );
  if (match) return match[0] as AdminEntity;
  if (pathname.includes('/check-in')) return 'attendees';
  if (pathname.includes('/analytics')) return 'reports';
  if (pathname.includes('/settings')) return 'team';
  return null;
}
