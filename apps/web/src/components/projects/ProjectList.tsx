"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";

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
  const shouldReduceMotion = useReducedMotion();

  if (projects.length === 0) {
    return (
      <div className="glass-card flex flex-col items-center justify-center rounded-3xl p-16 text-center">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/[0.08] bg-surface-secondary/80 text-2xl shadow-inner">
          📁
        </div>
        <h2 className="mt-4 text-base font-bold text-text-primary">
          No projects yet
        </h2>
        <p className="mt-1.5 text-sm text-text-secondary">
          Create your first project to start scripting and generating presenter videos
        </p>
      </div>
    );
  }

  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {projects.map((project, index) => (
        <motion.div
          key={project.id}
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{
            type: "spring",
            stiffness: 240,
            damping: 22,
            delay: index * 0.05,
          }}
        >
          <Link
            href={`/projects/${project.id}`}
            className="glass-card group relative block rounded-3xl p-6 transition-all duration-300 hover:-translate-y-1"
          >
            <div className="flex items-center justify-between gap-3">
              <h3 className="text-base font-bold text-text-primary group-hover:text-accent transition-colors truncate">
                {project.name}
              </h3>
              <span className="text-xs text-accent font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
                →
              </span>
            </div>

            <div className="mt-4 flex items-center gap-3 text-xs">
              <span className="rounded-md border border-white/[0.06] bg-surface-secondary/80 px-2.5 py-1 text-text-secondary font-medium">
                {project._count.scripts} {project._count.scripts === 1 ? "script" : "scripts"}
              </span>
              <span className="rounded-md border border-white/[0.06] bg-surface-secondary/80 px-2.5 py-1 text-text-secondary font-medium">
                {project._count.videos} {project._count.videos === 1 ? "video" : "videos"}
              </span>
            </div>

            <p className="mt-3 text-[11px] text-text-muted">
              Updated {new Date(project.updatedAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
            </p>
          </Link>
        </motion.div>
      ))}
    </div>
  );
}

