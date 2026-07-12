import React, { useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { AdminEntity, useAdminData } from '../components/AdminProvider';
import { entityMeta } from '../components/adminConfig';
export function AdminCreatePage() {
  const { entity: entityParam } = useParams();
  const navigate = useNavigate();
  const { createRecord } = useAdminData();
  const entity = (entityParam ?? 'events') as AdminEntity;
  const meta = entityMeta[entity] ?? entityMeta.events;
  useEffect(() => {
    const id = createRecord(entity, {
      name: `New ${meta.singular}`,
      subtitle: 'Complete the details to finish setup',
      status: 'Draft',
      value: '—'
    });
    navigate(`/admin/${entity}/${id}`, {
      replace: true
    });
  }, [createRecord, entity, meta.singular, navigate]);
  return (
    <main className="min-h-[calc(100vh-64px)] bg-slate-100 p-8">
      <p className="text-sm text-slate-500">
        Preparing your new {meta.singular}…
      </p>
    </main>);

}