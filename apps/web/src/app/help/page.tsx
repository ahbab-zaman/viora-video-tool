import { AppShell } from "@/components/layout/AppShell";

export default function HelpPage() {
  return (
    <AppShell>
      <div className="space-y-6">
        <h1 className="text-2xl font-semibold text-text-primary">Help</h1>
        <p className="text-text-secondary">
          Documentation and support resources.
        </p>
      </div>
    </AppShell>
  );
}