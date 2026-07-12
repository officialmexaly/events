import type { AdminEntity } from '@/components/AdminProvider';
import { getEntityFromPath } from '@/components/adminConfig';

/**
 * The 14 route slugs reachable under /admin/:resource in the old
 * react-router setup. Several of these (check-in, analytics, settings)
 * are aliases that resolve to an underlying AdminEntity via
 * getEntityFromPath rather than being AdminEntity values themselves.
 */
export const ADMIN_RESOURCES = [
'events',
'ticket-types',
'venues',
'orders',
'refunds',
'payouts',
'attendees',
'check-in',
'promo-codes',
'campaigns',
'analytics',
'reports',
'team',
'settings'] as
const;

export type AdminResource = (typeof ADMIN_RESOURCES)[number];

export function isAdminResource(value: string): value is AdminResource {
  return (ADMIN_RESOURCES as readonly string[]).includes(value);
}

/**
 * Resolve a route slug (e.g. "check-in", "analytics", "settings", "events")
 * to the underlying AdminEntity used by AdminProvider/AdminDataTable.
 * Returns null when the slug isn't one of the known admin resources.
 */
export function resolveEntity(resource: string): AdminEntity | null {
  if (!isAdminResource(resource)) return null;
  return getEntityFromPath(`/admin/${resource}`);
}
