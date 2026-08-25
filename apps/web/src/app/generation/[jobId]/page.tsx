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
  failed: "Generation failed",
};

const PIPELINE_STEPS = [
  "processing_script",
  "generating_voice",
  "generating_avatar",
  "rendering",
  "uploading",
];

export default async function GenerationPage({
  params,
}: {
  params: { jobId: string };
}) {
  const user = await getCurrentUser();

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
    where: { id: params.jobId },
    include: { project: true, script: true },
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

  const currentStepIndex = PIPELINE_STEPS.indexOf(job.status);
  const isCompleted = job.status === "completed";
  const isFailed = job.status === "failed";
  const isRunning = !isCompleted && !isFailed;

  return (
    <AppShell>
      <div className="mx-auto max-w-2xl space-y-8">
        <div>
          <Link
            href={`/projects/${job.projectId}`}
            className="text-sm text-text-secondary hover:text-text-primary"
          >
            ← Back to {job.project.name}
          </Link>
          <h1 className="mt-2 text-2xl font-semibold text-text-primary">
            {isCompleted ? "Video ready" : isFailed ? "Generation failed" : "Generating video"}
          </h1>
        </div>

        <div className="rounded-2xl border border-border bg-surface p-6">
          <h2 className="mb-4 text-base font-semibold text-text-primary">
            Pipeline progress
          </h2>
          <div className="space-y-3">
            {PIPELINE_STEPS.map((step, index) => {
              const isDone = currentStepIndex > index || isCompleted;
              const isCurrent = job.status === step && isRunning;

              return (
                <div
                  key={step}
                  className="flex items-center gap-3"
                >
                  <div
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-medium ${
                      isDone
                        ? "bg-success/10 text-success"
                        : isCurrent
                          ? "bg-accent/10 text-accent"
                          : "bg-surface-secondary text-text-muted"
                    }`}
                  >
                    {isDone ? "✓" : index + 1}
                  </div>
                  <span
                    className={`text-sm ${
                      isDone
                        ? "text-text-primary"
                        : isCurrent
                          ? "text-accent"
                          : "text-text-muted"
                    }`}
                  >
                    {STEP_LABELS[step] || step}
                  </span>
                  {isCurrent && (
                    <div className="ml-auto h-4 w-4 animate-spin rounded-full border-2 border-accent border-t-transparent" />
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {isFailed && (
          <div className="rounded-2xl border border-border bg-surface p-6">
            <h2 className="mb-2 text-base font-semibold text-text-primary">
              What happened?
            </h2>
            <p className="mb-4 text-sm text-text-secondary">
              {job.errorMessage || "An unexpected error occurred during generation."}
            </p>
            <p className="text-sm text-text-muted">
              Your project and script are safe. You can try generating again.
            </p>
          </div>
        )}

        {isCompleted && (
          <div className="rounded-2xl border border-border bg-surface p-6">
            <h2 className="mb-4 text-base font-semibold text-text-primary">
              What&apos;s next?
            </h2>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/videos"
                className="rounded-md bg-accent px-4 py-2 text-sm font-medium text-accent-foreground transition-colors hover:bg-accent-hover"
              >
                View in Video Library
              </Link>
              <Link
                href={`/create?project=${job.projectId}`}
                className="rounded-md border border-border px-4 py-2 text-sm font-medium text-text-primary transition-colors hover:bg-surface-hover"
              >
                Create another video
              </Link>
            </div>
          </div>
        )}

        {isRunning && (
          <p className="text-center text-sm text-text-muted">
            You can safely leave this page. The generation will continue in the
            background.
          </p>
        )}
      </div>
    </AppShell>
  );
}
