"use client";

import { motion, useReducedMotion } from "motion/react";

type ExampleVideo = {
  title: string;
  category: string;
  duration: string;
};

const videos: ExampleVideo[] = [
  {
    title: "Product launch announcement",
    category: "Marketing",
    duration: "0:45",
  },
  {
    title: "Course introduction",
    category: "Education",
    duration: "1:12",
  },
  {
    title: "Weekly team update",
    category: "Internal comms",
    duration: "0:38",
  },
  {
    title: "LinkedIn thought leadership",
    category: "Social media",
    duration: "0:52",
  },
  {
    title: "Sales outreach pitch",
    category: "Sales",
    duration: "0:41",
  },
  {
    title: "Feature walkthrough",
    category: "Product demo",
    duration: "1:05",
  },
];

export function ExampleVideos() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="bg-surface-secondary px-6 py-20">
      <div className="mx-auto max-w-5xl">
        <div className="mb-12 text-center">
          <h2 className="text-2xl font-semibold text-text-primary">
            Example videos
          </h2>
          <p className="mt-3 text-text-secondary">
            See what you can create with Viora
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {videos.map((video, index) => (
            <motion.div
              key={video.title}
              className="group cursor-pointer overflow-hidden rounded-2xl border border-border bg-surface"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={shouldReduceMotion ? undefined : { scale: 1.02 }}
            >
              <div className="aspect-video w-full bg-surface-secondary">
                <div className="flex h-full items-center justify-center">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-background/80 text-text-secondary backdrop-blur-sm transition-colors group-hover:text-accent">
                    <svg
                      className="h-4 w-4"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </div>
                </div>
              </div>
              <div className="p-4">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium text-text-primary">
                    {video.title}
                  </p>
                  <span className="text-xs text-text-muted">
                    {video.duration}
                  </span>
                </div>
                <p className="mt-1 text-xs text-text-secondary">
                  {video.category}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
