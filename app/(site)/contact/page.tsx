import type { Metadata } from 'next';
import { ContactClient } from './ContactClient';

export const metadata: Metadata = {
  title: 'Contact — Gatherly',
  description:
    'Need help with a ticket, have an event in mind, or want to work together? Get in touch with the Gatherly team.'
};

export default function ContactPage() {
  return <ContactClient />;
}
