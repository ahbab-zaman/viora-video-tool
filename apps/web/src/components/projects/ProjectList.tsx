"use client";

import Link from "next/link";

type Project = {
  id: string;
  name: string;
  createdAt: Date;
  updatedAt: Date;
  _count: {
    scripts: number;
    videos: number;
  };
};

type ProjectListProps = {
  projects: Project[];
};

export function ProjectList({ projects }: ProjectListProps) {
  if (projects.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-border bg-surface py-16 text-center">
        <span className="text-3xl text-text-muted" aria-hidden="true">
          📁
        </span>
        <h2 className="mt-4 text-base font-semibold text-text-primary">
          No projects yet
        </h2>
        <p className="mt-2 text-sm text-text-secondary">
          Create your first project to start generating videos
        </p>
      </div>
    );
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {projects.map((project) => (
        <Link
          key={project.id}
          href={`/projects/${project.id}`}
          className="group rounded-2xl border border-border bg-surface p-6 transition-all hover:border-accent/30 hover:bg-surface-hover"
        >
          <h3 className="text-base font-semibold text-text-primary group-hover:text-accent">
            {project.name}
          </h3>
          <div className="mt-3 flex items-center gap-4 text-xs text-text-secondary">
            <span>{project._count.scripts} scripts</span>
            <span>{project._count.videos} videos</span>
          </div>
          <p className="mt-2 text-xs text-text-muted">
            Updated {new Date(project.updatedAt).toLocaleDateString()}
          </p>
        </Link>
      ))}
    </div>
  );
}
