import { AppShell } from "@/components/layout/AppShell";
import { Skeleton } from "@/components/ui/Skeleton";

export default function DashboardLoading() {
  return (
    <AppShell>
      <div className="space-y-8">
        <div>
          <Skeleton className="h-9 w-52 rounded-xl" />
          <Skeleton className="mt-2.5 h-4 w-72 rounded-md" />
        </div>

        {/* Quick action bar */}
        <div className="relative overflow-hidden rounded-2xl border border-white/[0.06] bg-surface/50 p-4 backdrop-blur-md">
          <div className="flex items-center justify-between gap-4">
            <Skeleton className="h-10 w-64 rounded-xl" />
            <Skeleton className="h-10 w-36 rounded-xl" />
          </div>
        </div>

        {/* Hero banner card */}
        <div className="relative overflow-hidden rounded-3xl border border-white/[0.06] bg-surface/60 p-8 backdrop-blur-md">
          <div className="max-w-md space-y-4">
            <Skeleton className="h-7 w-3/4 rounded-xl" />
            <Skeleton className="h-4 w-full rounded-md" />
            <Skeleton className="h-4 w-2/3 rounded-md" />
            <Skeleton className="mt-2 h-10 w-40 rounded-xl" />
          </div>
        </div>

        {/* Two-column overview */}
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Recent projects */}
          <div className="relative overflow-hidden rounded-3xl border border-white/[0.06] bg-surface/50 p-6 backdrop-blur-md">
            <div className="mb-5 flex items-center justify-between">
              <Skeleton className="h-6 w-36 rounded-lg" />
              <Skeleton className="h-4 w-16 rounded-md" />
            </div>
            <div className="space-y-3">
              {Array.from({ length: 3 }).map((_, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between rounded-xl border border-white/[0.04] bg-surface-secondary/60 p-3.5"
                >
                  <div className="space-y-2">
                    <Skeleton className="h-4 w-44 rounded-md" />
                    <Skeleton className="h-3 w-28 rounded-md" />
                  </div>
                  <Skeleton className="h-8 w-16 rounded-lg" />
                </div>
              ))}
            </div>
          </div>

          {/* Usage & statistics */}
          <div className="relative overflow-hidden rounded-3xl border border-white/[0.06] bg-surface/50 p-6 backdrop-blur-md">
            <div className="mb-5 flex items-center justify-between">
              <Skeleton className="h-6 w-24 rounded-lg" />
              <Skeleton className="h-4 w-16 rounded-md" />
            </div>
            <div className="space-y-4">
              {Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Skeleton className="h-4 w-32 rounded-md" />
                    <Skeleton className="h-4 w-10 rounded-md" />
                  </div>
                  <Skeleton className="h-2.5 w-full rounded-full" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}

