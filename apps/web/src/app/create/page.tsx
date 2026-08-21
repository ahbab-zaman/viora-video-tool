import { AppShell } from "@/components/layout/AppShell";

export default function CreatePage() {
  return (
    <AppShell>
      <div className="space-y-6">
        <h1 className="text-2xl font-semibold text-text-primary">
          Create Video
        </h1>
        <p className="text-text-secondary">
          Start creating your AI-powered video.
        </p>
      </div>
    </AppShell>
  );
}