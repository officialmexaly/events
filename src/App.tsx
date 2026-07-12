import React from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { AdminShell } from './components/AdminShell';
import { AppShell } from './components/AppShell';
import { AboutPage } from './pages/AboutPage';
import { AdminCreatePage } from './pages/AdminCreatePage';
import { AdminDashboardPage } from './pages/AdminDashboardPage';
import { AdminDetailPage } from './pages/AdminDetailPage';
import { AdminListPage } from './pages/AdminListPage';
import { AdminWorkspacePage } from './pages/AdminWorkspacePage';
import { ConfirmationPage } from './pages/ConfirmationPage';
import { ContactPage } from './pages/ContactPage';
import { EventDetailPage } from './pages/EventDetailPage';
import { EventsPage } from './pages/EventsPage';
import { GalleryPage } from './pages/GalleryPage';
import { HomePage } from './pages/HomePage';
import { ProfilePage } from './pages/ProfilePage';
const adminResources = [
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
'settings'];

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppShell />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/events" element={<EventsPage />} />
          <Route path="/events/:eventId" element={<EventDetailPage />} />
          <Route path="/gallery" element={<GalleryPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/confirmation" element={<ConfirmationPage />} />
          <Route path="/profile" element={<ProfilePage />} />
        </Route>
        <Route path="/admin" element={<AdminShell />}>
          <Route index element={<AdminDashboardPage />} />
          <Route path="workspace" element={<AdminWorkspacePage />} />
          {adminResources.map((resource) =>
          <Route key={resource} path={resource}>
              <Route index element={<AdminListPage />} />
              <Route path="new" element={<AdminCreatePage />} />
              <Route path=":recordId" element={<AdminDetailPage />} />
            </Route>
          )}
        </Route>
      </Routes>
    </BrowserRouter>);

}