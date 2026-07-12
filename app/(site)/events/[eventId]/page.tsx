import { redirect } from 'next/navigation';
import { events } from '@/data/events';
import { EventDetailClient } from './EventDetailClient';

type EventDetailPageProps = {
  params: Promise<{ eventId: string }>;
};

export default async function EventDetailPage({ params }: EventDetailPageProps) {
  const { eventId } = await params;
  const event = events.find((item) => item.id === eventId);

  if (!event) {
    redirect('/');
  }

  return <EventDetailClient event={event} />;
}
