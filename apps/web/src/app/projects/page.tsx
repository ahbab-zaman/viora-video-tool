import { AppShell } from "@/components/layout/AppShell";

export default function ProjectsPage() {
  return (
    <AppShell>
      <div className="space-y-6">
        <h1 className="text-2xl font-semibold text-text-primary">Projects</h1>
        <p className="text-text-secondary">Your projects will appear here.</p>
      </div>
    </AppShell>
  );
}