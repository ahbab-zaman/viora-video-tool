import { AppShell } from "@/components/layout/AppShell";
import { getProjects } from "@/actions/projects";
import { ProjectList } from "@/components/projects/ProjectList";
import { CreateProjectButton } from "@/components/projects/CreateProjectButton";

export default async function ProjectsPage() {
  const result = await getProjects();
  const projects = result.success && result.data ? result.data : [];

  return (
    <AppShell>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-text-primary">
              Projects
            </h1>
            <p className="mt-1 text-text-secondary">
              Organize your videos, scripts, and generations
            </p>
          </div>
          <CreateProjectButton />
        </div>

        <ProjectList projects={projects} />
      </div>
    </AppShell>
  );
}
