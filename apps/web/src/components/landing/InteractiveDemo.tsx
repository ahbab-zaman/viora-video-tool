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
    description: "Photo becomes a talking head",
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
    <section className="bg-surface-secondary px-6 py-20">
      <div className="mx-auto max-w-5xl">
        <div className="mb-12 text-center">
          <h2 className="text-2xl font-semibold text-text-primary">
            From prompt to video in minutes
          </h2>
          <p className="mt-3 text-text-secondary">
            See how Viora transforms your idea into a presenter video
          </p>
        </div>

        <div className="flex flex-col items-center gap-4 md:flex-row md:items-start md:justify-between md:gap-2">
          {steps.map((step, index) => (
            <motion.div
              key={step.label}
              className="flex items-center gap-2 md:flex-col md:items-center md:gap-3"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="flex items-center gap-3 md:flex-col md:items-center md:gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-border bg-surface text-lg">
                  {step.icon}
                </div>
                <div className="text-left md:text-center">
                  <p className="text-sm font-medium text-text-primary">
                    {step.label}
                  </p>
                  <p className="mt-0.5 text-xs text-text-muted">
                    {step.description}
                  </p>
                </div>
              </div>
              {index < steps.length - 1 && (
                <svg
                  className="h-4 w-4 shrink-0 text-text-muted md:mt-1 md:h-4 md:w-4 md:rotate-0"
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
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
