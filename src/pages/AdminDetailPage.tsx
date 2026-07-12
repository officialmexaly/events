import React, { FormEvent, useEffect, useState } from 'react';
import { ArrowLeft, Save, Trash2 } from 'lucide-react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  AdminEntity,
  AdminRecord,
  useAdminData } from
'../components/AdminProvider';
import { entityMeta } from '../components/adminConfig';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/Tabs';
export function AdminDetailPage() {
  const { entity: entityParam, recordId } = useParams();
  const entity = (entityParam ?? 'events') as AdminEntity;
  const navigate = useNavigate();
  const { records, updateRecord, deleteRecord } = useAdminData();
  const record = records[entity]?.find((item) => item.id === recordId);
  const [draft, setDraft] = useState<AdminRecord | null>(record ?? null);
  const meta = entityMeta[entity];
  useEffect(() => setDraft(record ?? null), [record]);
  if (!record || !draft)
  return (
    <main className="min-h-[calc(100vh-64px)] bg-slate-100 p-8">
        <div className="mx-auto max-w-4xl rounded-2xl bg-white p-10 text-center">
          <h1 className="text-xl font-semibold">Record not found</h1>
          <Link
          to={`/admin/${entity}`}
          className="mt-4 inline-block text-sm font-medium underline">
          
            Back to {meta.plural}
          </Link>
        </div>
      </main>);

  function setField(field: string, value: string) {
    setDraft((current) =>
    current ?
    {
      ...current,
      [field]: value
    } :
    current
    );
  }
  function save(event: FormEvent) {
    event.preventDefault();
    updateRecord(entity, record.id, draft);
  }
  function remove() {
    deleteRecord(entity, record.id);
    navigate(`/admin/${entity}`);
  }
  return (
    <main className="min-h-[calc(100vh-64px)] bg-slate-100 p-4 sm:p-8">
      <form onSubmit={save} className="mx-auto max-w-6xl">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <Link
              to={`/admin/${entity}`}
              className="inline-flex items-center gap-1 text-sm font-medium text-slate-500 hover:text-slate-950">
              
              <ArrowLeft size={16} /> {meta.plural}
            </Link>
            <p className="mt-5 text-sm font-medium text-orange-600">
              {meta.singular} detail
            </p>
            <h1 className="mt-1 text-3xl font-semibold tracking-tight">
              {draft.name}
            </h1>
            <p className="mt-2 text-sm text-slate-500">
              Edit details locally in this prototype. Changes are not persisted
              to a backend.
            </p>
          </div>
          <div className="flex gap-2">
            <Button type="button" variant="destructive" onClick={remove}>
              <Trash2 size={16} /> Delete
            </Button>
            <Button type="submit">
              <Save size={16} /> Save changes
            </Button>
          </div>
        </div>
        <Tabs defaultValue="details" className="mt-8">
          <TabsList
            variant="line"
            className="w-full justify-start overflow-x-auto">
            
            <TabsTrigger value="details">Details</TabsTrigger>
            <TabsTrigger value="settings">Settings</TabsTrigger>
            <TabsTrigger value="activity">Activity</TabsTrigger>
          </TabsList>
          <TabsContent value="details" className="mt-6">
            <section className="grid gap-6 lg:grid-cols-[1fr_320px]">
              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <h2 className="font-semibold">Core information</h2>
                <div className="mt-5 grid gap-5 sm:grid-cols-2">
                  <Field label="Name">
                    <Input
                      value={draft.name}
                      onChange={(event) => setField('name', event.target.value)} />
                    
                  </Field>
                  <Field label="Status">
                    <select
                      value={draft.status}
                      onChange={(event) =>
                      setField('status', event.target.value)
                      }
                      className="h-9 rounded-md border border-input bg-transparent px-3 text-sm">
                      
                      <option>Draft</option>
                      <option>Active</option>
                      <option>Published</option>
                      <option>Paid</option>
                      <option>Pending</option>
                      <option>Archived</option>
                    </select>
                  </Field>
                  <Field label="Summary" className="sm:col-span-2">
                    <Input
                      value={draft.subtitle}
                      onChange={(event) =>
                      setField('subtitle', event.target.value)
                      } />
                    
                  </Field>
                  <Field label="Value">
                    <Input
                      value={draft.value}
                      onChange={(event) =>
                      setField('value', event.target.value)
                      } />
                    
                  </Field>
                  <Field label="Internal reference">
                    <Input value={draft.id} disabled />
                  </Field>
                  <Field label="Description" className="sm:col-span-2">
                    <textarea
                      value={draft.description ?? ''}
                      onChange={(event) =>
                      setField('description', event.target.value)
                      }
                      rows={5}
                      className="resize-none rounded-md border border-input bg-transparent px-3 py-2 text-sm"
                      placeholder={`Add a note about this ${meta.singular}`} />
                    
                  </Field>
                </div>
              </div>
              <aside className="h-fit rounded-2xl bg-slate-950 p-6 text-white">
                <h2 className="font-semibold">Record health</h2>
                <dl className="mt-5 space-y-4 text-sm">
                  <div className="flex justify-between border-b border-white/10 pb-3">
                    <dt className="text-slate-400">Status</dt>
                    <dd>{draft.status}</dd>
                  </div>
                  <div className="flex justify-between border-b border-white/10 pb-3">
                    <dt className="text-slate-400">Last update</dt>
                    <dd>{draft.updated}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-slate-400">Prototype storage</dt>
                    <dd>Session only</dd>
                  </div>
                </dl>
              </aside>
            </section>
          </TabsContent>
          <TabsContent value="settings" className="mt-6">
            <section className="rounded-2xl border border-slate-200 bg-white p-6">
              <h2 className="font-semibold">Operational settings</h2>
              <p className="mt-2 text-sm text-slate-500">
                Fine-tune access, notifications, and availability for this
                record.
              </p>
              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <Field label="Owner">
                  <Input
                    value={draft.owner ?? 'Studio Nine'}
                    onChange={(event) => setField('owner', event.target.value)} />
                  
                </Field>
                <Field label="Visibility">
                  <select
                    value={draft.visibility ?? 'Internal'}
                    onChange={(event) =>
                    setField('visibility', event.target.value)
                    }
                    className="h-9 rounded-md border border-input bg-transparent px-3 text-sm">
                    
                    <option>Internal</option>
                    <option>Public</option>
                    <option>Private</option>
                  </select>
                </Field>
                <Field label="Notification email">
                  <Input
                    type="email"
                    value={draft.email ?? ''}
                    onChange={(event) => setField('email', event.target.value)}
                    placeholder="team@example.com" />
                  
                </Field>
                <Field label="Tags">
                  <Input
                    value={draft.tags ?? ''}
                    onChange={(event) => setField('tags', event.target.value)}
                    placeholder="VIP, priority, partner" />
                  
                </Field>
              </div>
            </section>
          </TabsContent>
          <TabsContent value="activity" className="mt-6">
            <section className="rounded-2xl border border-slate-200 bg-white p-6">
              <h2 className="font-semibold">Activity timeline</h2>
              <div className="mt-6 space-y-5 border-l border-slate-200 pl-5 text-sm">
                <div>
                  <p className="font-medium">Record opened for editing</p>
                  <p className="mt-1 text-slate-500">Just now · You</p>
                </div>
                <div>
                  <p className="font-medium">Last saved changes</p>
                  <p className="mt-1 text-slate-500">
                    {draft.updated} · Studio Nine
                  </p>
                </div>
                <div>
                  <p className="font-medium">Record created</p>
                  <p className="mt-1 text-slate-500">Prototype data seed</p>
                </div>
              </div>
            </section>
          </TabsContent>
        </Tabs>
      </form>
    </main>);

}
function Field({
  label,
  children,
  className = ''




}: {label: string;children: React.ReactNode;className?: string;}) {
  return (
    <label className={`grid gap-2 text-sm font-medium ${className}`}>
      <span>{label}</span>
      {children}
    </label>);

}