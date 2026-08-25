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
    <section className="bg-surface-secondary px-6 py-20">
      <div className="mx-auto max-w-5xl">
        <div className="mb-12 text-center">
          <h2 className="text-2xl font-semibold text-text-primary">
            Powered by AI
          </h2>
          <p className="mt-3 text-text-secondary">
            Everything you need to create professional presenter videos without
            recording a single frame
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {capabilities.map((cap, index) => (
            <motion.div
              key={cap.title}
              className="rounded-2xl border border-border bg-surface p-6"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <span className="text-accent text-lg" aria-hidden="true">
                {cap.icon}
              </span>
              <h3 className="mt-3 text-base font-semibold text-text-primary">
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
