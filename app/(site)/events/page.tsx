import { Suspense } from 'react';
import type { Metadata } from 'next';
import { EventsClient } from './EventsClient';

export const metadata: Metadata = {
  title: 'Browse events — Gatherly',
  description:
    'Search and filter hundreds of music, technology, food, arts, wellness, and business events by city, category, and date.'
};

export default function EventsPage() {
  return (
    <Suspense fallback={null}>
      <EventsClient />
    </Suspense>
  );
}
