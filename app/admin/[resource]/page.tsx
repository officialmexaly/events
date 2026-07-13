import React from 'react';
import { notFound } from 'next/navigation';
import { AdminDataTable } from '@/components/AdminDataTable';
import { EventsListView } from '@/components/admin/pages/EventsListView';
import { AudienceCrmView } from '@/components/admin/pages/AudienceCrmView';
import { SalesRevenueView } from '@/components/admin/pages/SalesRevenueView';
import { InsightsAnalyticsView } from '@/components/admin/pages/InsightsAnalyticsView';
import { resolveEntity } from '../_lib/resource';

export default async function AdminListPage({
  params
}: {
  params: Promise<{resource: string;}>;
}) {
  const { resource } = await params;
  const entity = resolveEntity(resource);
  if (!entity) notFound();

  if (entity === 'events') {
    return <EventsListView />;
  }
  if (entity === 'attendees') {
    return <AudienceCrmView />;
  }
  if (entity === 'orders') {
    return <SalesRevenueView />;
  }
  if (entity === 'reports') {
    return <InsightsAnalyticsView />;
  }

  return <AdminDataTable entity={entity} />;
}
