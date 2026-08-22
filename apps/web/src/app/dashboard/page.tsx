import { AppShell } from "@/components/layout/AppShell";
import Link from "next/link";

export default function DashboardPage() {
  return (
    <AppShell>
      <div className="space-y-8">
        <div>
          <h1 className="text-2xl font-semibold text-text-primary">
            Welcome back
          </h1>
          <p className="mt-1 text-text-secondary">
            What do you want to create today?
          </p>
        </div>

        <div className="rounded-xl border border-border bg-surface/80 p-4 backdrop-blur-md">
          <div className="flex items-center gap-3">
            <span className="text-accent text-lg" aria-hidden="true">
              ✦
            </span>
            <input
              type="text"
              placeholder="Describe your video idea..."
              className="flex-1 bg-transparent py-2 text-sm text-text-primary placeholder-text-muted focus:outline-none"
              aria-label="Describe your video idea"
            />
            <Link
              href="/login?callbackUrl=/create"
              className="shrink-0 rounded-md bg-accent px-4 py-2 text-sm font-medium text-accent-foreground transition-colors hover:bg-accent-hover"
            >
              Create
            </Link>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-border bg-surface p-6">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-base font-semibold text-text-primary">
                Recent projects
              </h2>
              <Link
                href="/projects"
                className="text-xs text-text-secondary hover:text-text-primary"
              >
                View all
              </Link>
            </div>
            <div className="flex flex-col items-center justify-center py-8 text-center">
              <span className="text-2xl text-text-muted" aria-hidden="true">
                📁
              </span>
              <p className="mt-3 text-sm text-text-secondary">
                No projects yet
              </p>
              <p className="mt-1 text-xs text-text-muted">
                Create your first project to get started
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-surface p-6">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-base font-semibold text-text-primary">
                Recent videos
              </h2>
              <Link
                href="/videos"
                className="text-xs text-text-secondary hover:text-text-primary"
              >
                View all
              </Link>
            </div>
            <div className="flex flex-col items-center justify-center py-8 text-center">
              <span className="text-2xl text-text-muted" aria-hidden="true">
                ▶
              </span>
              <p className="mt-3 text-sm text-text-secondary">
                No videos yet
              </p>
              <p className="mt-1 text-xs text-text-muted">
                Generate your first video to see it here
              </p>
            </div>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-border bg-surface p-6">
            <h2 className="mb-4 text-base font-semibold text-text-primary">
              Generation status
            </h2>
            <div className="flex flex-col items-center justify-center py-4 text-center">
              <p className="text-sm text-text-secondary">
                No active generations
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-surface p-6">
            <h2 className="mb-4 text-base font-semibold text-text-primary">
              Usage
            </h2>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-text-secondary">
                  Videos generated
                </span>
                <span className="text-sm font-medium text-text-primary">
                  0
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-text-secondary">
                  Storage used
                </span>
                <span className="text-sm font-medium text-text-primary">
                  0 MB
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-text-secondary">
                  AI requests
                </span>
                <span className="text-sm font-medium text-text-primary">
                  0
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
