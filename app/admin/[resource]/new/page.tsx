"use client";

import React, { use, useEffect } from 'react';
import { notFound, useRouter } from 'next/navigation';
import { useAdminData } from '@/components/AdminProvider';
import { entityMeta } from '@/components/adminConfig';
import { resolveEntity } from '../../_lib/resource';

export default function AdminCreatePage({
  params
}: {
  params: Promise<{resource: string;}>;
}) {
  const { resource } = use(params);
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
    <main className="min-h-[calc(100vh-64px)] bg-slate-100 p-8">
      <p className="text-sm text-slate-500">
        Preparing your new {meta.singular}…
      </p>
    </main>);

}
