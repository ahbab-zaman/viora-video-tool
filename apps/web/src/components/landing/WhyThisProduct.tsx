"use client";

import { motion, useReducedMotion } from "motion/react";

type Reason = {
  icon: string;
  title: string;
  description: string;
};

const reasons: Reason[] = [
  {
    icon: "📷",
    title: "No camera required",
    description:
      "One photo is all you need. No recording, no lighting setup, no green screen — just upload and go.",
  },
  {
    icon: "✦",
    title: "AI writes your script",
    description:
      "Describe your message and the AI crafts a professional script. Edit it conversationally until it sounds right.",
  },
  {
    icon: "⚡",
    title: "Ready in minutes",
    description:
      "From prompt to finished video in minutes, not hours. No editing software, no rendering queues, no waiting.",
  },
  {
    icon: "🎯",
    title: "Studio-grade quality",
    description:
      "Natural voice modulation, smooth lip sync, and crisp output that looks like it was produced by a film crew.",
  },
  {
    icon: "🔄",
    title: "Reusable digital twin",
    description:
      "Upload once, create infinite videos. The same AI presenter powers your demos, ads, tutorials, and emails.",
  },
  {
    icon: "💰",
    title: "Fraction of the cost",
    description:
      "Eliminate expensive agency retainers, studio bookings, and voice actors. Scale your video output 100x.",
  },
];

export function WhyThisProduct() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative px-6 py-28 border-t border-white/[0.04]">
      <div className="mx-auto max-w-6xl">
        <div className="mb-16 text-center space-y-3">
          <span className="text-xs font-semibold uppercase tracking-wider text-accent">
            The Viora Advantage
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-text-primary">
            Why choose Viora
          </h2>
          <p className="mx-auto max-w-xl text-base text-text-secondary">
            The fastest, most seamless way to create presenter videos without physical production hurdles
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map((reason, index) => (
            <motion.div
              key={reason.title}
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
                {reason.icon}
              </div>
              <h3 className="mt-5 text-lg font-semibold text-text-primary group-hover:text-accent transition-colors">
                {reason.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                {reason.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

