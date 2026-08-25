import { AppShell } from "@/components/layout/AppShell";
import { Skeleton, SkeletonButton } from "@/components/ui/Skeleton";

export default function VideosLoading() {
  return (
    <AppShell>
      <div className="space-y-6">
        <div>
          <Skeleton className="h-8 w-44 rounded-xl" />
          <Skeleton className="mt-2 h-4 w-28 rounded-md" />
        </div>

        <div className="space-y-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <Skeleton className="h-10 w-full max-w-sm rounded-xl" />
            <SkeletonButton className="w-36 rounded-xl" />
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <div
                key={i}
                className="relative overflow-hidden rounded-2xl border border-white/[0.06] bg-surface/60 backdrop-blur-md"
              >
                <Skeleton className="aspect-video w-full rounded-t-2xl border-0 border-b border-white/[0.04]" />
                <div className="p-4 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <Skeleton className="h-4 w-32 rounded-md" />
                    <Skeleton className="h-3 w-10 rounded-md" />
                  </div>
                  <Skeleton className="h-3 w-20 rounded-md" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AppShell>
  );
}

