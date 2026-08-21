import { AppShell } from "@/components/layout/AppShell";

export default function VideosPage() {
  return (
    <AppShell>
      <div className="space-y-6">
        <h1 className="text-2xl font-semibold text-text-primary">
          Video Library
        </h1>
        <p className="text-text-secondary">Your videos will appear here.</p>
      </div>
    </AppShell>
  );
}