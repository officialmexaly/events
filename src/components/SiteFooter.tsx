import React from 'react';
import {
  ArrowUp,
  CalendarDays,
  Instagram,
  Linkedin,
  Twitter } from
'lucide-react';
import { Link } from 'react-router-dom';
const footerLinks = [
{
  label: 'Discover events',
  to: '/events'
},
{
  label: 'The Gatherly Journal',
  to: '/gallery'
},
{
  label: 'About us',
  to: '/about'
},
{
  label: 'Contact',
  to: '/contact'
}];

export function SiteFooter() {
  function scrollTop() {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  }
  return (
    <footer className="bg-slate-950 text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1.2fr_1fr_0.8fr]">
        <div>
          <div className="flex items-center gap-2 text-lg font-semibold">
            <span className="flex size-9 items-center justify-center rounded-lg bg-orange-500">
              <CalendarDays size={18} />
            </span>
            Gatherly
          </div>
          <p className="mt-5 max-w-sm leading-7 text-slate-300">
            A better way to find the rooms, people, and ideas worth showing up
            for.
          </p>
          <div className="mt-6 flex gap-2">
            {[Instagram, Twitter, Linkedin].map((Icon) =>
            <a
              key={Icon.displayName}
              href="#"
              className="flex size-9 items-center justify-center rounded-full border border-white/15 text-slate-200 hover:bg-white/10"
              aria-label="Gatherly social channel">
              
                <Icon size={16} />
              </a>
            )}
          </div>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-orange-300">
            Explore
          </p>
          <nav className="mt-4 grid gap-3" aria-label="Footer navigation">
            {footerLinks.map((link) =>
            <Link
              key={link.to}
              to={link.to}
              className="text-sm text-slate-300 hover:text-white">
              
                {link.label}
              </Link>
            )}
            <Link
              to="/admin"
              className="text-sm text-slate-300 hover:text-white">
              
              Organizer workspace
            </Link>
          </nav>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-orange-300">
            Keep moving
          </p>
          <p className="mt-4 text-sm leading-6 text-slate-300">
            New experiences are added daily across cities, scenes, and
            communities.
          </p>
          <button
            type="button"
            onClick={scrollTop}
            className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-orange-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-300">
            
            Back to top <ArrowUp size={16} />
          </button>
        </div>
      </div>
      <div className="border-t border-white/10 px-4 py-5 text-center text-xs text-slate-400">
        © 2026 Gatherly. Built for better plans.
      </div>
    </footer>);

}