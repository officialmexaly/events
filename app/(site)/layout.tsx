"use client";

import React from 'react';
import { usePathname } from 'next/navigation';
import { Navbar } from '@/components/Navbar';
import { SiteFooter } from '@/components/SiteFooter';

// Routes whose page starts with a full-bleed image hero right below the nav.
// Other routes (e.g. /profile, /confirmation, /events/[eventId]) keep their
// hero inset in a padded container, so an overlaid nav would float over plain
// background instead of the hero image.
const transparentNavRoutes = new Set([
'/',
'/about',
'/events',
'/contact',
'/gallery']);


export default function SiteLayout({
  children
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const transparent = transparentNavRoutes.has(pathname);
  return (
    <div className="min-h-screen w-full bg-stone-50 font-heading text-slate-950">
      <Navbar transparent={transparent} />
      {children}
      <SiteFooter />
    </div>);

}
