import { Suspense } from 'react';
import type { Metadata } from 'next';
import { HomeClient } from './HomeClient';

export const metadata: Metadata = {
  title: 'Gatherly — Find the room that moves you',
  description:
    'Discover music, technology, food, arts, wellness, and business events near you, and book tickets in a familiar, simple checkout flow.'
};

export default function HomePage() {
  return (
    <Suspense fallback={null}>
      <HomeClient />
    </Suspense>
  );
}
