import { AppShell } from "@/components/layout/AppShell";
import { Skeleton } from "@/components/ui/Skeleton";

export default function ProjectDetailLoading() {
  return (
    <AppShell>
      <div className="space-y-6">
        <div>
          <Skeleton className="h-4 w-24" />
          <Skeleton className="mt-2 h-8 w-48" />
          <Skeleton className="mt-1 h-4 w-32" />
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-border bg-surface p-6">
            <div className="mb-4 flex items-center justify-between">
              <Skeleton className="h-5 w-20" />
              <Skeleton className="h-4 w-8" />
            </div>
            <div className="flex flex-col items-center justify-center py-8">
              <Skeleton className="h-8 w-8 rounded-full" />
              <Skeleton className="mt-3 h-4 w-24" />
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-surface p-6">
            <div className="mb-4 flex items-center justify-between">
              <Skeleton className="h-5 w-16" />
              <Skeleton className="h-4 w-8" />
            </div>
            <div className="flex flex-col items-center justify-center py-8">
              <Skeleton className="h-8 w-8 rounded-full" />
              <Skeleton className="mt-3 h-4 w-28" />
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-border bg-surface p-6">
          <Skeleton className="mb-4 h-5 w-28" />
          <div className="flex flex-wrap gap-3">
            <Skeleton className="h-9 w-32 rounded-md" />
            <Skeleton className="h-9 w-44 rounded-md" />
          </div>
        </div>
      </div>
    </AppShell>
  );
}
