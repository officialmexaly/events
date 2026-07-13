"use client";

import React, { useEffect } from 'react';
import { notFound, useParams, useRouter } from 'next/navigation';
import { useAdminData } from '@/components/AdminProvider';
import { entityMeta } from '@/components/adminConfig';
import { resolveEntity } from '../../_lib/resource';

export default function AdminCreatePage() {
  const { resource } = useParams<{ resource: string }>();
  const entity = resolveEntity(resource);
  if (!entity) notFound();
  const router = useRouter();
  const { createRecord } = useAdminData();
  const meta = entityMeta[entity];
  useEffect(() => {
    const id = createRecord(entity, {
      name: `New ${meta.singular}`,
      subtitle: 'Complete the details to finish setup',
      status: 'Draft',
      value: '—'
    });
    router.replace(`/admin/${resource}/${id}`);
  }, [createRecord, entity, meta.singular, resource, router]);
  return (
    <main className="flex min-h-[calc(100vh-64px)] items-center justify-center">
      <div className="rounded-[1.75rem] border border-white/10 bg-white/[0.06] px-6 py-5 text-white shadow-[0_24px_60px_-40px_rgba(2,6,23,0.75)] backdrop-blur-xl">
        <p className="text-sm text-slate-300">
          Preparing your new {meta.singular}…
        </p>
      </div>
    </main>);

}
