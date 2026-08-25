"use client";

import { motion, useReducedMotion } from "motion/react";

type Step = {
  icon: string;
  label: string;
  description: string;
};

const steps: Step[] = [
  {
    icon: "💬",
    label: "Prompt",
    description: "Describe your video",
  },
  {
    icon: "✦",
    label: "Script",
    description: "AI writes the script",
  },
  {
    icon: "🎙",
    label: "Voice",
    description: "Natural voice generated",
  },
  {
    icon: "🧑",
    label: "Presenter",
    description: "Photo becomes talking head",
  },
  {
    icon: "🎬",
    label: "Video",
    description: "Final video rendered",
  },
];

export function InteractiveDemo() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative px-6 py-24 border-y border-white/[0.04] bg-surface-secondary/40 backdrop-blur-sm">
      <div className="mx-auto max-w-6xl">
        <div className="mb-16 text-center space-y-3">
          <span className="text-xs font-semibold uppercase tracking-wider text-accent">
            Seamless Workflow
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-text-primary">
            From prompt to video in minutes
          </h2>
          <p className="mx-auto max-w-xl text-base text-text-secondary">
            See how Viora transforms your simple idea into an ultra-realistic presenter video
          </p>
        </div>

        <div className="flex flex-col items-center gap-4 md:flex-row md:items-start md:justify-between md:gap-2">
          {steps.map((step, index) => (
            <motion.div
              key={step.label}
              className="flex w-full items-center justify-between gap-3 md:w-auto md:flex-col md:items-center md:gap-4"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 24, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{
                type: "spring",
                stiffness: 240,
                damping: 22,
                delay: index * 0.08,
              }}
            >
              <div className="flex items-center gap-4 md:flex-col md:items-center md:gap-3 group">
                <motion.div
                  className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/[0.08] bg-surface/80 text-xl shadow-lg backdrop-blur-md transition-all duration-300 group-hover:border-accent/40 group-hover:bg-surface-hover group-hover:shadow-[0_0_20px_rgba(139,92,246,0.2)]"
                  whileHover={{ y: -3, scale: 1.05 }}
                >
                  {step.icon}
                </motion.div>
                <div className="text-left md:text-center">
                  <p className="text-sm font-semibold text-text-primary group-hover:text-accent transition-colors">
                    {step.label}
                  </p>
                  <p className="mt-0.5 text-xs text-text-muted">
                    {step.description}
                  </p>
                </div>
              </div>

              {index < steps.length - 1 && (
                <div className="hidden md:flex items-center justify-center pt-3 text-white/20">
                  <svg
                    className="h-5 w-5 animate-pulse text-accent/40"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

