"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";

export function FinalCTA() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="bg-surface-secondary px-6 py-20">
      <div className="mx-auto max-w-2xl text-center">
        <motion.h2
          className="text-2xl font-semibold text-text-primary sm:text-3xl"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5 }}
        >
          Ready to create your first video?
        </motion.h2>
        <motion.p
          className="mt-4 text-text-secondary"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          Upload a photo, describe what you want to say, and let Viora generate
          a professional presenter video in minutes.
        </motion.p>
        <motion.div
          className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <Link
            href="/login?callbackUrl=/dashboard"
            className="rounded-md bg-accent px-6 py-3 text-sm font-medium text-accent-foreground transition-colors hover:bg-accent-hover"
          >
            Start creating for free
          </Link>
          <Link
            href="#how-it-works"
            className="rounded-md border border-border px-6 py-3 text-sm font-medium text-text-primary transition-colors hover:bg-surface-hover"
          >
            See how it works
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
