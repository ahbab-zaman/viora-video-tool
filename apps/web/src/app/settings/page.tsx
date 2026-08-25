import { AppShell } from "@/components/layout/AppShell";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export default async function SettingsPage() {
  const user = await getCurrentUser();

  const usage = user
    ? await prisma.usage.findUnique({ where: { userId: user.id } })
    : null;

  return (
    <AppShell>
      <div className="mx-auto max-w-2xl space-y-8">
        <div>
          <h1 className="text-2xl font-semibold text-text-primary">Settings</h1>
          <p className="mt-1 text-text-secondary">
            Manage your account and preferences.
          </p>
        </div>

        <div className="rounded-2xl border border-border bg-surface p-6">
          <h2 className="mb-4 text-base font-semibold text-text-primary">
            Account
          </h2>
          <div className="space-y-4">
            <div>
              <label className="mb-1 block text-sm font-medium text-text-secondary">
                Name
              </label>
              <p className="text-sm text-text-primary">
                {user?.name || "Not set"}
              </p>
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium text-text-secondary">
                Email
              </label>
              <p className="text-sm text-text-primary">
                {user?.email || "Not set"}
              </p>
            </div>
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
                {usage?.videosGenerated ?? 0}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-text-secondary">
                Total generation time
              </span>
              <span className="text-sm font-medium text-text-primary">
                {usage
                  ? `${Math.round(usage.totalGenerationDurationMs / 1000)}s`
                  : "0s"}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-text-secondary">
                Total video duration
              </span>
              <span className="text-sm font-medium text-text-primary">
                {usage
                  ? `${Math.round(usage.totalVideoDuration)}s`
                  : "0s"}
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
            <div className="flex items-center justify-between">
              <span className="text-sm text-text-secondary">AI requests</span>
              <span className="text-sm font-medium text-text-primary">
                {usage?.aiRequests ?? 0}
              </span>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-border bg-surface p-6">
          <h2 className="mb-4 text-base font-semibold text-text-primary">
            Preferences
          </h2>
          <div className="space-y-4">
            <div>
              <label className="mb-1 block text-sm font-medium text-text-secondary">
                Default voice
              </label>
              <select
                className="w-full rounded-lg border border-border bg-surface px-3 py-2 text-sm text-text-primary focus:outline-none focus:ring-1 focus:ring-accent"
                aria-label="Default voice"
              >
                <option value="default">Default</option>
              </select>
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium text-text-secondary">
                Default speaking style
              </label>
              <select
                className="w-full rounded-lg border border-border bg-surface px-3 py-2 text-sm text-text-primary focus:outline-none focus:ring-1 focus:ring-accent"
                aria-label="Default speaking style"
              >
                <option value="normal">Normal</option>
                <option value="conversational">Conversational</option>
                <option value="formal">Formal</option>
                <option value="enthusiastic">Enthusiastic</option>
                <option value="storytelling">Storytelling</option>
              </select>
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
