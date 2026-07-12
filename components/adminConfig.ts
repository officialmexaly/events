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
  Users } from
'lucide-react';
import { AdminEntity } from '@/components/AdminProvider';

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
