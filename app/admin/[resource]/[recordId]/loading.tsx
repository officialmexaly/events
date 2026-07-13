import { Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col justify-between gap-4 rounded-xl bg-surface-container-lowest/80 p-4 shadow-level-2 backdrop-blur-md backdrop-saturate-150 sm:flex-row sm:items-center">
        <div className="flex items-center gap-3">
          <Skeleton className="size-9 rounded-md" />
          <Skeleton className="h-6 w-48" />
          <Skeleton className="h-6 w-16 rounded-full" />
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          <Skeleton className="h-8 w-16 rounded-md" />
          <Skeleton className="h-8 w-16 rounded-md" />
          <Skeleton className="h-8 w-20 rounded-md" />
          <Skeleton className="h-8 w-20 rounded-md" />
          <Skeleton className="h-8 w-16 rounded-md" />
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[300px_1fr]">
        <div className="flex flex-col gap-4 rounded-xl bg-surface-container-low/80 p-4 shadow-level-1 backdrop-blur-md backdrop-saturate-150">
          <Skeleton className="aspect-square w-full rounded-lg" />
          <div className="flex flex-col gap-3">
            <Skeleton className="h-5 w-full" />
            <Skeleton className="h-5 w-full" />
            <Skeleton className="h-5 w-full" />
            <Skeleton className="h-5 w-full" />
          </div>
          <Skeleton className="h-px w-full" />
          <Skeleton className="h-6 w-full" />
        </div>

        <div className="rounded-xl bg-surface-container-lowest/80 shadow-level-1 backdrop-blur-md backdrop-saturate-150">
          <div className="flex gap-6 border-b border-slate-border px-4 py-3">
            <Skeleton className="h-5 w-16" />
            <Skeleton className="h-5 w-16" />
          </div>
          <div className="grid gap-5 p-6 sm:grid-cols-2">
            {Array.from({ length: 6 }).map((_, index) => (
              <div className="flex flex-col gap-2" key={index}>
                <Skeleton className="h-3 w-20" />
                <Skeleton className="h-9 w-full" />
              </div>
            ))}
            <div className="flex flex-col gap-2 sm:col-span-2">
              <Skeleton className="h-3 w-20" />
              <Skeleton className="h-24 w-full" />
            </div>
          </div>
        </div>
      </div>

      <div className="rounded-xl bg-surface-container-lowest/80 p-5 shadow-level-1 backdrop-blur-md backdrop-saturate-150">
        <Skeleton className="h-5 w-32" />
        <div className="mt-4 flex items-start gap-3">
          <Skeleton className="size-8 shrink-0 rounded-full" />
          <Skeleton className="h-16 flex-1 rounded-md" />
        </div>
      </div>

      <div className="rounded-xl bg-surface-container-low/80 p-5 shadow-level-1 backdrop-blur-md backdrop-saturate-150">
        <Skeleton className="h-5 w-40" />
        <div className="mt-6 flex flex-col gap-4">
          {Array.from({ length: 3 }).map((_, index) => (
            <div className="flex items-start gap-3" key={index}>
              <Skeleton className="size-6 shrink-0 rounded-full" />
              <div className="flex flex-1 flex-col gap-2">
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-3 w-24" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
