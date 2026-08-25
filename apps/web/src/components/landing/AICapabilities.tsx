"use client";

import { motion, useReducedMotion } from "motion/react";

type Capability = {
  icon: string;
  title: string;
  description: string;
};

const capabilities: Capability[] = [
  {
    icon: "✦",
    title: "Script generation",
    description:
      "Describe your video idea and the AI writes a professional script tailored to your audience and platform.",
  },
  {
    icon: "🎙",
    title: "Natural voice",
    description:
      "Generate lifelike speech from your script with multiple voice styles and tones to choose from.",
  },
  {
    icon: "🧑",
    title: "Presenter animation",
    description:
      "Transform any portrait photo into a talking-head presenter with realistic lip sync and expressions.",
  },
  {
    icon: "💬",
    title: "Conversational editing",
    description:
      "Refine your script by chatting with the AI — 'make it shorter', 'more energetic', or 'for LinkedIn'.",
  },
  {
    icon: "🎬",
    title: "Video rendering",
    description:
      "The AI assembles audio, animation, and transitions into a polished, downloadable video.",
  },
  {
    icon: "⚡",
    title: "Fast pipeline",
    description:
      "From prompt to finished video in minutes — no manual editing, no rendering farm, no waiting hours.",
  },
];

export function AICapabilities() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative px-6 py-28">
      {/* Subtle background glow */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[400px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/5 blur-[120px]"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-6xl">
        <div className="mb-16 text-center space-y-3">
          <span className="text-xs font-semibold uppercase tracking-wider text-accent">
            Core Technology
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-text-primary">
            Powered by state-of-the-art AI
          </h2>
          <p className="mx-auto max-w-xl text-base text-text-secondary">
            Everything you need to produce cinematic presenter videos without recording a single frame
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {capabilities.map((cap, index) => (
            <motion.div
              key={cap.title}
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
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/[0.08] bg-surface-secondary/80 text-xl shadow-inner group-hover:border-accent/40 group-hover:bg-accent/10 transition-colors">
                <span className="text-accent">{cap.icon}</span>
              </div>
              <h3 className="mt-5 text-lg font-semibold text-text-primary group-hover:text-accent transition-colors">
                {cap.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                {cap.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

