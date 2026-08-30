import { AppShell } from "@/components/layout/AppShell";
import { getProjects } from "@/actions/projects";
import Link from "next/link";

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const result = await getProjects();
  const projects = result.success && result.data ? result.data : [];
  const project = projects.find((p) => p.id === id);

  if (!project) {
    return (
      <AppShell>
        <div className="space-y-6">
          <h1 className="text-2xl font-semibold text-text-primary">
            Project not found
          </h1>
          <p className="text-text-secondary">
            This project doesn&apos;t exist or you don&apos;t have access to it.
          </p>
          <Link
            href="/projects"
            className="inline-block rounded-md bg-accent px-4 py-2 text-sm font-medium text-accent-foreground transition-colors hover:bg-accent-hover"
          >
            Back to projects
          </Link>
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell>
      <div className="space-y-6">
        <div>
          <Link
            href="/projects"
            className="text-sm text-text-secondary hover:text-text-primary"
          >
            ← All projects
          </Link>
          <h1 className="mt-2 text-2xl font-semibold text-text-primary">
            {project.name}
          </h1>
          <p className="mt-1 text-text-secondary">
            Created {new Date(project.createdAt).toLocaleDateString()}
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-border bg-surface p-6">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-base font-semibold text-text-primary">
                Scripts
              </h2>
              <span className="text-sm text-text-secondary">
                {project._count.scripts}
              </span>
            </div>
            <div className="flex flex-col items-center justify-center py-8 text-center">
              <span className="text-2xl text-text-muted" aria-hidden="true">
                ✦
              </span>
              <p className="mt-3 text-sm text-text-secondary">
                {project._count.scripts === 0
                  ? "No scripts yet"
                  : `${project._count.scripts} scripts created`}
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-surface p-6">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-base font-semibold text-text-primary">
                Videos
              </h2>
              <span className="text-sm text-text-secondary">
                {project._count.videos}
              </span>
            </div>
            <div className="flex flex-col items-center justify-center py-8 text-center">
              <span className="text-2xl text-text-muted" aria-hidden="true">
                ▶
              </span>
              <p className="mt-3 text-sm text-text-secondary">
                {project._count.videos === 0
                  ? "No videos yet"
                  : `${project._count.videos} videos generated`}
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-border bg-surface p-6">
          <h2 className="mb-4 text-base font-semibold text-text-primary">
            Quick actions
          </h2>
          <div className="flex flex-wrap gap-3">
            <Link
              href={`/create?project=${project.id}`}
              className="rounded-md bg-accent px-4 py-2 text-sm font-medium text-accent-foreground transition-colors hover:bg-accent-hover"
            >
              ✦ Create video
            </Link>
            <button
              type="button"
              className="rounded-md border border-border px-4 py-2 text-sm font-medium text-text-primary transition-colors hover:bg-surface-hover"
            >
              Upload presenter photo
            </button>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
