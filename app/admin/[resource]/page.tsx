import React from 'react';
import { notFound } from 'next/navigation';
import { AdminDataTable } from '@/components/AdminDataTable';
import { entityMeta } from '@/components/adminConfig';
import { resolveEntity } from '../_lib/resource';

export default async function AdminListPage({
  params
}: {
  params: Promise<{resource: string;}>;
}) {
  const { resource } = await params;
  const entity = resolveEntity(resource);
  if (!entity) notFound();
  const meta = entityMeta[entity];
  return (
    <main className="min-h-[calc(100vh-64px)] bg-slate-100 p-4 sm:p-8">
      <div className="mx-auto max-w-7xl">
        <p className="text-sm font-medium text-orange-600">
          Organizer workspace
        </p>
        <h1 className="mt-1 text-3xl font-semibold tracking-tight">
          {meta.plural}
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">
          {meta.description}
        </p>
        <AdminDataTable entity={entity} />
      </div>
    </main>);

}
