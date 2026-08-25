import { AppShell } from "@/components/layout/AppShell";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import Link from "next/link";

const STEP_LABELS: Record<string, string> = {
  queued: "Queued",
  processing_script: "Preparing script",
  generating_voice: "Generating voice",
  generating_avatar: "Creating presenter",
  rendering: "Rendering video",
  uploading: "Uploading video",
  completed: "Video ready",
  failed: "Failed",
};

export default async function DashboardPage() {
  const user = await getCurrentUser();

  const activeJobs = user
    ? await prisma.generationJob.findMany({
        where: {
          userId: user.id,
          status: {
            in: [
              "queued",
              "processing_script",
              "generating_voice",
              "generating_avatar",
              "rendering",
              "uploading",
            ],
          },
        },
        include: { project: { select: { name: true } } },
        orderBy: { createdAt: "desc" },
        take: 5,
      })
    : [];

  const recentProjects = user
    ? await prisma.project.findMany({
        where: { userId: user.id },
        orderBy: { updatedAt: "desc" },
        take: 4,
        include: { _count: { select: { scripts: true, videos: true } } },
      })
    : [];

  const usage = user
    ? await prisma.usage.findUnique({
        where: { userId: user.id },
      })
    : null;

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
              href="/create"
              className="shrink-0 rounded-md bg-accent px-4 py-2 text-sm font-medium text-accent-foreground transition-colors hover:bg-accent-hover"
            >
              Create
            </Link>
          </div>
        </div>

        {activeJobs.length > 0 && (
          <div className="rounded-2xl border border-accent/30 bg-accent/5 p-6">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-base font-semibold text-text-primary">
                Active generations
              </h2>
              <span className="rounded-full bg-accent/10 px-2 py-0.5 text-xs font-medium text-accent">
                {activeJobs.length} running
              </span>
            </div>
            <div className="space-y-3">
              {activeJobs.map((job) => (
                <Link
                  key={job.id}
                  href={`/generation/${job.id}`}
                  className="flex items-center justify-between rounded-xl border border-border bg-surface p-4 transition-all hover:border-accent/30 hover:bg-surface-hover"
                >
                  <div>
                    <p className="text-sm font-medium text-text-primary">
                      {job.project.name}
                    </p>
                    <p className="text-xs text-text-muted">
                      {STEP_LABELS[job.status] || job.status}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="h-3 w-3 animate-pulse rounded-full bg-accent" />
                    <span className="text-xs text-text-secondary">View</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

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
            {recentProjects.length === 0 ? (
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
            ) : (
              <div className="space-y-2">
                {recentProjects.map((project) => (
                  <Link
                    key={project.id}
                    href={`/projects/${project.id}`}
                    className="flex items-center justify-between rounded-xl border border-border bg-surface p-4 transition-all hover:border-accent/30 hover:bg-surface-hover"
                  >
                    <div>
                      <p className="text-sm font-medium text-text-primary">
                        {project.name}
                      </p>
                      <p className="text-xs text-text-muted">
                        {project._count.scripts} scripts · {project._count.videos} videos
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>

          <div className="rounded-2xl border border-border bg-surface p-6">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-base font-semibold text-text-primary">
                Usage
              </h2>
            </div>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-text-secondary">
                  Videos generated
                </span>
                <span className="text-sm font-medium text-text-primary">
                  {usage?.videosGenerated ?? 0}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-text-secondary">
                  AI requests
                </span>
                <span className="text-sm font-medium text-text-primary">
                  {usage?.aiRequests ?? 0}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-text-secondary">
                  Failed generations
                </span>
                <span className="text-sm font-medium text-text-primary">
                  {usage?.failedGenerations ?? 0}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
