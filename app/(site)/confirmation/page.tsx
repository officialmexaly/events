import { Suspense } from 'react';
import type { Metadata } from 'next';
import { ConfirmationClient } from './ConfirmationClient';

export const metadata: Metadata = {
  title: 'Booking confirmed — Gatherly',
  description: 'Your Gatherly tickets are ready.'
};

export default function ConfirmationPage() {
  return (
    <Suspense fallback={null}>
      <ConfirmationClient />
    </Suspense>
  );
}
