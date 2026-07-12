import type { Metadata } from 'next';
import { GalleryClient } from './GalleryClient';

export const metadata: Metadata = {
  title: 'The Gatherly Journal — Gallery',
  description:
    'A digital event magazine — part photo essay, part field guide, entirely about being there.'
};

export default function GalleryPage() {
  return <GalleryClient />;
}
