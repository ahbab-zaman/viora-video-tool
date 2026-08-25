import { AppShell } from "@/components/layout/AppShell";
import { Skeleton, SkeletonButton } from "@/components/ui/Skeleton";

export default function ProjectDetailLoading() {
  return (
    <AppShell>
      <div className="space-y-6">
        <div>
          <Skeleton className="h-4 w-28 rounded-md" />
          <Skeleton className="mt-2.5 h-8 w-56 rounded-xl" />
          <Skeleton className="mt-1.5 h-4 w-36 rounded-md" />
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <div className="relative overflow-hidden rounded-3xl border border-white/[0.06] bg-surface/50 p-6 backdrop-blur-md">
            <div className="mb-4 flex items-center justify-between">
              <Skeleton className="h-5 w-24 rounded-lg" />
              <Skeleton className="h-4 w-8 rounded-md" />
            </div>
            <div className="flex flex-col items-center justify-center py-8">
              <Skeleton className="h-10 w-10 rounded-full" />
              <Skeleton className="mt-3 h-4 w-28 rounded-md" />
            </div>
          </div>

          <div className="relative overflow-hidden rounded-3xl border border-white/[0.06] bg-surface/50 p-6 backdrop-blur-md">
            <div className="mb-4 flex items-center justify-between">
              <Skeleton className="h-5 w-20 rounded-lg" />
              <Skeleton className="h-4 w-8 rounded-md" />
            </div>
            <div className="flex flex-col items-center justify-center py-8">
              <Skeleton className="h-10 w-10 rounded-full" />
              <Skeleton className="mt-3 h-4 w-32 rounded-md" />
            </div>
          </div>
        </div>

        <div className="relative overflow-hidden rounded-3xl border border-white/[0.06] bg-surface/50 p-6 backdrop-blur-md">
          <Skeleton className="mb-4 h-5 w-32 rounded-lg" />
          <div className="flex flex-wrap gap-3">
            <SkeletonButton className="w-36 rounded-xl" />
            <SkeletonButton className="w-48 rounded-xl" />
          </div>
        </div>
      </div>
    </AppShell>
  );
}

