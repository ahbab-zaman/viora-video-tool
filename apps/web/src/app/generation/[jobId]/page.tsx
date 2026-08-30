import { AppShell } from "@/components/layout/AppShell";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { GenerationProgress } from "@/components/generation/GenerationProgress";
import Link from "next/link";

export default async function GenerationPage({
  params,
}: {
  params: Promise<{ jobId: string }>;
}) {
  const user = await getCurrentUser();
  const { jobId } = await params;

  if (!user) {
    return (
      <AppShell>
        <div className="space-y-6">
          <h1 className="text-2xl font-semibold text-text-primary">
            Unauthorized
          </h1>
          <Link
            href="/dashboard"
            className="inline-block rounded-md bg-accent px-4 py-2 text-sm font-medium text-accent-foreground transition-colors hover:bg-accent-hover"
          >
            Go to dashboard
          </Link>
        </div>
      </AppShell>
    );
  }

  const job = await prisma.generationJob.findUnique({
    where: { id: jobId },
    include: { project: { select: { name: true } } },
  });

  if (!job || job.userId !== user.id) {
    return (
      <AppShell>
        <div className="space-y-6">
          <h1 className="text-2xl font-semibold text-text-primary">
            Job not found
          </h1>
          <p className="text-text-secondary">
            This generation job doesn&apos;t exist or you don&apos;t have
            access to it.
          </p>
          <Link
            href="/dashboard"
            className="inline-block rounded-md bg-accent px-4 py-2 text-sm font-medium text-accent-foreground transition-colors hover:bg-accent-hover"
          >
            Go to dashboard
          </Link>
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell>
      <GenerationProgress
        jobId={job.id}
        initialStatus={job.status}
        projectName={job.project.name}
        projectId={job.projectId}
      />
    </AppShell>
  );
}
