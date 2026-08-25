"use client";

import { motion, useReducedMotion } from "motion/react";

type Step = {
  number: string;
  title: string;
  description: string;
};

const steps: Step[] = [
  {
    number: "1",
    title: "Upload a photo",
    description:
      "Upload any portrait photo — a headshot, selfie, or professional photo. Viora uses it as your AI presenter.",
  },
  {
    number: "2",
    title: "Write or generate a script",
    description:
      "Describe what you want to say, or let the AI write a script for you. Edit it conversationally until it's perfect.",
  },
  {
    number: "3",
    title: "AI creates your video",
    description:
      "Viora generates natural voice, animates your photo into a talking presenter, and renders a downloadable video.",
  },
];

export function HowItWorks() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="px-6 py-20">
      <div className="mx-auto max-w-4xl">
        <div className="mb-12 text-center">
          <h2 className="text-2xl font-semibold text-text-primary">
            How it works
          </h2>
          <p className="mt-3 text-text-secondary">
            Three steps to a presenter video
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              className="rounded-2xl border border-border bg-surface p-6"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
            >
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-accent/10 text-accent">
                <span className="text-sm font-semibold">{step.number}</span>
              </div>
              <h3 className="text-base font-semibold text-text-primary">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
