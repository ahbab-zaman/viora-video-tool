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
    <section className="relative px-6 py-28 border-t border-white/[0.04]">
      <div className="mx-auto max-w-6xl">
        <div className="mb-16 text-center space-y-3">
          <span className="text-xs font-semibold uppercase tracking-wider text-accent">
            Showcase
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-text-primary">
            Explore Example Creations
          </h2>
          <p className="mx-auto max-w-xl text-base text-text-secondary">
            See the diversity of avatars, voices, and formats you can produce effortlessly
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {videos.map((video, index) => (
            <motion.div
              key={video.title}
              className="glass-card group cursor-pointer overflow-hidden rounded-3xl transition-all duration-300"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 25, scale: 0.97 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-40px" }}
              whileHover={shouldReduceMotion ? undefined : { y: -4, scale: 1.01 }}
              transition={{
                type: "spring",
                stiffness: 220,
                damping: 20,
                delay: index * 0.07,
              }}
            >
              <div className="relative aspect-video w-full overflow-hidden bg-surface-secondary/80 flex items-center justify-center">
                <div
                  className="absolute inset-0 opacity-10 bg-[radial-gradient(#8b5cf6_1px,transparent_1px)] [background-size:12px_12px]"
                  aria-hidden="true"
                />
                <motion.div
                  className="flex h-12 w-12 items-center justify-center rounded-full border border-white/[0.1] bg-surface/90 text-accent shadow-xl backdrop-blur-md transition-all duration-300 group-hover:scale-110 group-hover:border-accent group-hover:bg-accent group-hover:text-white"
                  whileHover={{ scale: 1.15 }}
                >
                  <svg
                    className="h-5 w-5 ml-0.5"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </motion.div>

                {/* Duration chip */}
                <div className="absolute bottom-3 right-3 rounded-lg border border-white/[0.08] bg-black/60 px-2 py-0.5 text-[11px] font-medium text-white/90 backdrop-blur-md">
                  {video.duration}
                </div>
              </div>

              <div className="p-5">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-base font-semibold text-text-primary group-hover:text-accent transition-colors">
                    {video.title}
                  </p>
                </div>
                <div className="mt-2.5 flex items-center gap-2">
                  <span className="inline-block rounded-md border border-white/[0.06] bg-surface-secondary/80 px-2.5 py-1 text-xs font-medium text-text-secondary">
                    {video.category}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

