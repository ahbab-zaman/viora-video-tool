"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";

export function FinalCTA() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative px-6 py-28 border-t border-white/[0.04] overflow-hidden">
      {/* Background spotlight */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[350px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/15 blur-[100px]"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-4xl">
        <motion.div
          className="glass-card relative overflow-hidden rounded-3xl p-10 sm:p-14 text-center"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 30, scale: 0.96 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{
            type: "spring",
            stiffness: 220,
            damping: 22,
          }}
        >
          <div className="mx-auto max-w-xl space-y-4">
            <span className="text-xs font-semibold uppercase tracking-wider text-accent">
              Get Started In Seconds
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-text-primary">
              Ready to create your first presenter video?
            </h2>
            <p className="text-base text-text-secondary leading-relaxed">
              Upload a single portrait, describe what you want to say, and let Viora generate your studio-grade video in minutes.
            </p>

            <div className="pt-4 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
              <Link
                href="/login?callbackUrl=/dashboard"
                className="w-full sm:w-auto rounded-xl bg-accent px-8 py-3.5 text-sm font-semibold text-accent-foreground btn-accent-glow transition-all hover:bg-accent-hover active:scale-95"
              >
                Start creating for free ✦
              </Link>
              <Link
                href="#how-it-works"
                className="w-full sm:w-auto rounded-xl border border-white/[0.1] bg-surface-secondary/60 px-7 py-3.5 text-sm font-medium text-text-primary backdrop-blur-md transition-colors hover:bg-surface-hover hover:border-white/[0.2]"
              >
                See how it works
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

