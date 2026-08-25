import { AppShell } from "@/components/layout/AppShell";
import { Skeleton, SkeletonButton } from "@/components/ui/Skeleton";

export default function ProjectsLoading() {
  return (
    <AppShell>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <Skeleton className="h-8 w-36 rounded-xl" />
            <Skeleton className="mt-2 h-4 w-64 rounded-md" />
          </div>
          <SkeletonButton className="w-36 rounded-xl" />
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="relative overflow-hidden rounded-2xl border border-white/[0.06] bg-surface/50 p-6 backdrop-blur-md"
            >
              <Skeleton className="h-5 w-44 rounded-lg" />
              <div className="mt-4 flex items-center gap-4">
                <Skeleton className="h-3.5 w-20 rounded-md" />
                <Skeleton className="h-3.5 w-20 rounded-md" />
              </div>
              <Skeleton className="mt-3 h-3 w-28 rounded-md" />
            </div>
          ))}
        </div>
      </div>
    </AppShell>
  );
}

