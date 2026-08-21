import { AppShell } from "@/components/layout/AppShell";

export default function TemplatesPage() {
  return (
    <AppShell>
      <div className="space-y-6">
        <h1 className="text-2xl font-semibold text-text-primary">Templates</h1>
        <p className="text-text-secondary">
          Prompt and style templates will appear here.
        </p>
      </div>
    </AppShell>
  );
}