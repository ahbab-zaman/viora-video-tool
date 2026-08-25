"use client";

import { motion, useReducedMotion } from "motion/react";

type Step = {
  number: string;
  title: string;
  description: string;
};

const steps: Step[] = [
  {
    number: "01",
    title: "Upload a portrait",
    description:
      "Upload any portrait photo — a headshot, selfie, or corporate photo. Viora transforms it into your personalized AI presenter.",
  },
  {
    number: "02",
    title: "Shape your script",
    description:
      "Describe what you want to say, or let the AI author a high-converting script. Refine and tone-match with natural conversation.",
  },
  {
    number: "03",
    title: "Generate in seconds",
    description:
      "Viora synthesizes hyper-realistic audio, animates natural lip sync and facial expressions, and renders ready-to-share 1080p video.",
  },
];

export function HowItWorks() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative px-6 py-28 border-t border-white/[0.04] bg-surface-secondary/20">
      <div className="mx-auto max-w-6xl">
        <div className="mb-16 text-center space-y-3">
          <span className="text-xs font-semibold uppercase tracking-wider text-accent">
            Simple 3-Step Process
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-text-primary">
            How Viora Works
          </h2>
          <p className="mx-auto max-w-xl text-base text-text-secondary">
            Go from an idea to a fully rendered presenter video with zero production overhead
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              className="glass-card group relative rounded-3xl p-8 transition-all duration-300"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 25, scale: 0.97 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-40px" }}
              whileHover={shouldReduceMotion ? undefined : { y: -4, scale: 1.01 }}
              transition={{
                type: "spring",
                stiffness: 220,
                damping: 20,
                delay: index * 0.1,
              }}
            >
              <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl border border-accent/30 bg-accent/10 text-accent font-bold text-sm tracking-wider shadow-inner group-hover:border-accent/60 group-hover:bg-accent/20 transition-all">
                {step.number}
              </div>
              <h3 className="text-xl font-bold text-text-primary group-hover:text-accent transition-colors">
                {step.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-text-secondary">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

