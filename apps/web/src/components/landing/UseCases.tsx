"use client";

import { motion, useReducedMotion } from "motion/react";

type UseCase = {
  icon: string;
  title: string;
  description: string;
};

const useCases: UseCase[] = [
  {
    icon: "🚀",
    title: "Startup founders",
    description:
      "Create high-converting product demos and pitch videos without hiring a film crew or studio.",
  },
  {
    icon: "📣",
    title: "Growth Marketers",
    description:
      "Generate promotional videos, viral ad creatives, and multi-variant campaign content at scale.",
  },
  {
    icon: "📚",
    title: "Educators & Coaches",
    description:
      "Turn course modules and guides into presenter-led lesson videos without ever recording yourself.",
  },
  {
    icon: "💼",
    title: "Sales Leaders",
    description:
      "Send hyper-personalized outreach videos to key prospects that dramatically boost response rates.",
  },
  {
    icon: "🎨",
    title: "Content creators",
    description:
      "Produce daily talking-head reels and tutorials for YouTube, X, and LinkedIn in minutes.",
  },
  {
    icon: "⚡",
    title: "Product Engineers",
    description:
      "Build release walkthroughs and changelog videos straight from feature specs and changelog notes.",
  },
];

export function UseCases() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative px-6 py-28 border-t border-white/[0.04] bg-surface-secondary/20">
      <div className="mx-auto max-w-6xl">
        <div className="mb-16 text-center space-y-3">
          <span className="text-xs font-semibold uppercase tracking-wider text-accent">
            Versatile Solutions
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-text-primary">
            Built for creators & high-growth teams
          </h2>
          <p className="mx-auto max-w-xl text-base text-text-secondary">
            Whether you&apos;re pitching, teaching, or promoting — Viora generates the studio video while you focus on the vision
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {useCases.map((useCase, index) => (
            <motion.div
              key={useCase.title}
              className="glass-card group relative rounded-3xl p-7 transition-all duration-300"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 25, scale: 0.97 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-40px" }}
              whileHover={shouldReduceMotion ? undefined : { y: -4, scale: 1.01 }}
              transition={{
                type: "spring",
                stiffness: 220,
                damping: 20,
                delay: index * 0.06,
              }}
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/[0.08] bg-surface-secondary/80 text-2xl shadow-inner group-hover:border-accent/40 group-hover:scale-105 transition-all">
                {useCase.icon}
              </div>
              <h3 className="mt-5 text-lg font-semibold text-text-primary group-hover:text-accent transition-colors">
                {useCase.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                {useCase.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

