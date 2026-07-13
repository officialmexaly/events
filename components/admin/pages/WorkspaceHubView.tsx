"use client";

import Link from "next/link";
import {
  ArrowRight,
  Building2,
  CalendarDays,
  ClipboardCheck,
  Lock,
  Megaphone,
  ReceiptText,
  ShieldCheck,
  Users,
} from "lucide-react";

import { useAdminData } from "@/components/AdminProvider";
import { RevenueTrendChart } from "@/components/admin/shared/RevenueTrendChart";
import { StatCard } from "@/components/admin/shared/StatCard";

type DirectoryLink = {
  label: string;
  to?: string;
};

const directory: { title: string; links: DirectoryLink[] }[] = [
  {
    title: "Event assets",
    links: [
      { label: "Venues", to: "/admin/venues" },
      { label: "Ticket types", to: "/admin/ticket-types" },
      { label: "Speakers" },
      { label: "Sponsors" },
    ],
  },
  {
    title: "Operations",
    links: [
      { label: "Check-in logs", to: "/admin/check-in" },
      { label: "Team & staff", to: "/admin/team" },
      { label: "Feedback" },
      { label: "Equipment" },
    ],
  },
  {
    title: "Financials",
    links: [
      { label: "Payouts", to: "/admin/payouts" },
      { label: "Refunds", to: "/admin/refunds" },
      { label: "Invoices" },
      { label: "Sales tax" },
    ],
  },
  {
    title: "Analytics",
    links: [
      { label: "Reports & insights", to: "/admin/reports" },
      { label: "Attendee heatmap" },
      { label: "Referral sources" },
      { label: "Drop-off rates" },
    ],
  },
];

const quickAccess = [
  { label: "Create event", to: "/admin/events/new", icon: CalendarDays },
  { label: "Manage venues", to: "/admin/venues", icon: Building2 },
  { label: "Review orders", to: "/admin/orders", icon: ReceiptText },
  { label: "Send campaign", to: "/admin/campaigns", icon: Megaphone },
];

export function WorkspaceHubView() {
  const { records } = useAdminData();

  const trend = records.events.slice(0, 8).map((event, index) => ({
    label: `M${index + 1}`,
    value: event.attendeeCount ?? 0,
  }));

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="font-serif-display font-headline-lg text-headline-lg text-on-background">Workspace Hub</h1>
        <p className="mt-1 font-body-sm text-body-sm text-on-surface-variant">
          Manage the people, places, and preferences behind your event operation.
        </p>
      </div>

      <div className="grid grid-cols-12 gap-gutter">
        <StatCard
          className="col-span-12 sm:col-span-4"
          label="TEAM MEMBERS"
          icon={Users}
          value={String(records.team.length)}
          trendLabel="People with workspace access"
        />
        <StatCard
          className="col-span-12 sm:col-span-4"
          label="ACTIVE VENUES"
          icon={Building2}
          value={String(records.venues.length)}
          trendLabel="Locations ready to book"
        />
        <StatCard
          className="col-span-12 sm:col-span-4"
          label="LIVE CAMPAIGNS"
          icon={Megaphone}
          value={String(records.campaigns.filter((c) => c.status !== "Draft").length)}
          trendLabel="Messages sent or scheduled"
        />
      </div>

      <div className="grid grid-cols-12 gap-gutter">
        <div className="col-span-12 rounded-xl border border-slate-border/60 bg-surface-container-lowest/80 shadow-level-1 backdrop-blur-md backdrop-saturate-150 lg:col-span-8">
          <div className="border-b border-slate-border p-5">
            <h3 className="font-headline-md text-headline-md text-on-background">Workspace Trends</h3>
            <p className="mt-1 font-body-sm text-body-sm text-on-surface-variant">
              Attendee volume across your most recent events.
            </p>
          </div>
          <div className="p-5">
            <RevenueTrendChart data={trend} color="#15157d" />
          </div>
        </div>

        <div className="col-span-12 rounded-xl border border-slate-border/60 bg-surface-container-lowest/80 p-5 shadow-level-1 backdrop-blur-md backdrop-saturate-150 lg:col-span-4">
          <h3 className="font-headline-md text-headline-md text-on-background">Quick Access</h3>
          <div className="mt-4 grid grid-cols-2 gap-3">
            {quickAccess.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.label}
                  href={item.to}
                  className="flex flex-col items-start gap-2 rounded-md border border-slate-border p-3 transition-colors hover:border-primary/30 hover:bg-slate-surface"
                >
                  <Icon size={18} className="text-primary" />
                  <span className="font-table-header text-table-header text-on-background">{item.label}</span>
                </Link>
              );
            })}
          </div>
        </div>

        <div className="col-span-12 rounded-xl border border-slate-border/60 bg-surface-container-lowest/80 p-5 shadow-level-1 backdrop-blur-md backdrop-saturate-150 lg:col-span-6">
          <h3 className="font-headline-md text-headline-md text-on-background">Workspace Settings</h3>
          <dl className="mt-4 flex flex-col gap-3 font-body-sm text-body-sm">
            <div className="flex justify-between border-b border-slate-border pb-3">
              <dt className="text-on-surface-variant">Organization name</dt>
              <dd className="text-on-background">Gatherly Studio</dd>
            </div>
            <div className="flex justify-between border-b border-slate-border pb-3">
              <dt className="text-on-surface-variant">Region</dt>
              <dd className="text-on-background">Nigeria (Africa/Lagos)</dd>
            </div>
            <div className="flex justify-between border-b border-slate-border pb-3">
              <dt className="text-on-surface-variant">Billing tier</dt>
              <dd className="text-on-background">Studio</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-on-surface-variant">Payments API</dt>
              <dd className="inline-flex items-center gap-1.5 text-status-active">
                <span className="size-1.5 rounded-full bg-current" /> Connected
              </dd>
            </div>
          </dl>
          <Link
            href="/admin/team"
            className="mt-4 inline-flex items-center gap-1 font-label-caps text-label-caps text-primary hover:underline"
          >
            CONFIGURE <ArrowRight size={13} />
          </Link>
        </div>

        <div className="col-span-12 rounded-xl border border-slate-border/60 bg-surface-container-lowest/80 p-5 shadow-level-1 backdrop-blur-md backdrop-saturate-150 lg:col-span-6">
          <h3 className="flex items-center gap-2 font-headline-md text-headline-md text-on-background">
            <ShieldCheck size={18} className="text-primary" /> Security Policy
          </h3>
          <dl className="mt-4 flex flex-col gap-3 font-body-sm text-body-sm">
            <div className="flex justify-between border-b border-slate-border pb-3">
              <dt className="text-on-surface-variant">Two-factor authentication</dt>
              <dd className="text-status-active">Enforced</dd>
            </div>
            <div className="flex justify-between border-b border-slate-border pb-3">
              <dt className="text-on-surface-variant">Single sign-on</dt>
              <dd className="text-on-background">Not configured</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-on-surface-variant">Session timeout</dt>
              <dd className="text-on-background">12 hours</dd>
            </div>
          </dl>
          <button
            type="button"
            className="mt-4 inline-flex items-center gap-1 font-label-caps text-label-caps text-primary hover:underline"
          >
            <Lock size={13} /> REVIEW SECURITY LOGS
          </button>
        </div>
      </div>

      <div className="rounded-xl border border-slate-border/60 bg-surface-container-lowest/80 p-5 shadow-level-1 backdrop-blur-md backdrop-saturate-150">
        <h3 className="font-headline-md text-headline-md text-on-background">Masters &amp; Reports</h3>
        <div className="mt-4 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {directory.map((section) => (
            <div key={section.title}>
              <p className="font-label-caps text-label-caps text-on-surface-variant">{section.title}</p>
              <div className="mt-3 flex flex-col gap-2">
                {section.links.map((link) =>
                  link.to ? (
                    <Link
                      key={link.label}
                      href={link.to}
                      className="font-body-sm text-body-sm text-on-background hover:text-primary hover:underline"
                    >
                      {link.label}
                    </Link>
                  ) : (
                    <span
                      key={link.label}
                      className="font-body-sm text-body-sm text-outline-variant"
                      title="Coming soon"
                    >
                      {link.label}
                    </span>
                  )
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex items-start gap-3 rounded-md border border-primary-fixed bg-surface-container p-4">
        <ClipboardCheck size={18} className="mt-0.5 text-primary" />
        <div>
          <h4 className="font-table-header text-table-header text-on-background">Prototype notes</h4>
          <p className="mt-1 font-body-sm text-body-sm text-on-surface-variant">
            The admin workspace supports local create, update, and delete interactions while this page is open.
            Connect a backend, authentication, and authorization layer before using it with live event data.
          </p>
        </div>
      </div>
    </div>
  );
}
