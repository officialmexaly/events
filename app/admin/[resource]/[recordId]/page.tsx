"use client";

import Link from "next/link";
import { notFound, useParams, useRouter } from "next/navigation";

import { useAdminData } from "@/components/AdminProvider";
import { entityMeta } from "@/components/adminConfig";
import { EventEditForm } from "@/components/admin/pages/EventEditForm";
import { RecordEditForm } from "@/components/admin/pages/RecordEditForm";
import { resolveEntity } from "../../_lib/resource";

export default function AdminDetailPage() {
  const { resource, recordId } = useParams<{ resource: string; recordId: string }>();
  const entity = resolveEntity(resource);
  if (!entity) notFound();

  const router = useRouter();
  const { records, updateRecord, deleteRecord } = useAdminData();
  const record = records[entity]?.find((item) => item.id === recordId);
  const meta = entityMeta[entity];

  if (!record) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="mx-auto max-w-lg rounded-xl border border-slate-border/60 bg-surface-container-lowest/80 p-10 text-center shadow-level-1 backdrop-blur-md backdrop-saturate-150">
          <h1 className="font-headline-md text-headline-md text-on-background">Record not found</h1>
          <Link
            href={`/admin/${resource}`}
            className="mt-4 inline-block font-table-header text-table-header text-primary hover:underline"
          >
            Back to {meta.plural}
          </Link>
        </div>
      </div>
    );
  }

  const entityRecords = records[entity];
  const currentIndex = entityRecords.findIndex((item) => item.id === record.id);
  const prevHref = currentIndex > 0 ? `/admin/${resource}/${entityRecords[currentIndex - 1].id}` : undefined;
  const nextHref =
    currentIndex >= 0 && currentIndex < entityRecords.length - 1
      ? `/admin/${resource}/${entityRecords[currentIndex + 1].id}`
      : undefined;

  if (entity === "events") {
    return (
      <EventEditForm
        record={record}
        backHref={`/admin/${resource}`}
        prevHref={prevHref}
        nextHref={nextHref}
        onSave={(patch) => updateRecord(entity, record.id, patch)}
        onDelete={() => {
          deleteRecord(entity, record.id);
          router.push(`/admin/${resource}`);
        }}
      />
    );
  }

  return (
    <RecordEditForm
      record={record}
      entity={entity}
      backHref={`/admin/${resource}`}
      prevHref={prevHref}
      nextHref={nextHref}
      onSave={(patch) => updateRecord(entity, record.id, patch)}
      onDelete={() => {
        deleteRecord(entity, record.id);
        router.push(`/admin/${resource}`);
      }}
    />
  );
}
