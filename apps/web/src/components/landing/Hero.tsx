"use client";

import Link from "next/link";
import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";

export function Hero() {
  const [prompt, setPrompt] = useState("");
  const [isFocused, setIsFocused] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative flex flex-col items-center justify-center gap-12 px-6 pb-24 pt-36 text-center glow-hero">
      {/* Background ambient lighting effects */}
      <div
        className="pointer-events-none absolute -top-20 left-1/2 -z-10 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-accent/15 blur-[120px]"
        aria-hidden="true"
      />

      <div className="space-y-6 max-w-4xl">
        {/* Glowing AI Pill */}
        <motion.div
          className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-4 py-1.5 backdrop-blur-md"
          initial={shouldReduceMotion ? false : { opacity: 0, y: -15, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ type: "spring", stiffness: 300, damping: 25 }}
        >
          <span className="text-accent text-sm animate-pulse">✦</span>
          <span className="text-xs font-semibold tracking-wide text-accent-soft uppercase">
            Next-Gen AI Video Studio
          </span>
        </motion.div>

        <motion.h1
          className="text-4xl font-extrabold tracking-tight text-text-primary sm:text-6xl lg:text-7xl"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 240, damping: 24, delay: 0.05 }}
        >
          Create AI presenter videos
          <br />
          <span className="bg-gradient-to-r from-text-primary via-accent-soft to-accent bg-clip-text text-transparent">
            from a single photo
          </span>
        </motion.h1>

        <motion.p
          className="mx-auto max-w-2xl text-lg sm:text-xl leading-relaxed text-text-secondary"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 240, damping: 24, delay: 0.15 }}
        >
          Upload a portrait photo, describe what you want to say, and Viora
          generates a professional talking-head video — no camera, no recording,
          no editing required.
        </motion.p>
      </div>

      {/* Interactive Prompt Box */}
      <motion.div
        className="w-full max-w-2xl"
        initial={shouldReduceMotion ? false : { opacity: 0, y: 20, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ type: "spring", stiffness: 240, damping: 24, delay: 0.25 }}
      >
        <div
          className={`relative rounded-2xl border transition-all duration-300 p-2 backdrop-blur-xl ${
            isFocused
              ? "border-accent/60 bg-surface/90 shadow-[0_0_35px_-5px_rgba(139,92,246,0.35)]"
              : "border-white/[0.08] bg-surface/75 hover:border-white/[0.15] shadow-2xl"
          }`}
        >
          <div className="flex items-center gap-3 px-3">
            <span className="text-accent text-xl pl-1" aria-hidden="true">
              ✦
            </span>
            <input
              type="text"
              value={prompt}
              onFocus={() => setIsFocused(true)}
              onBlur={() => setIsFocused(false)}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Create a 30-second product demo for my SaaS..."
              className="flex-1 bg-transparent py-3 text-sm sm:text-base text-text-primary placeholder-text-muted focus:outline-none"
              aria-label="Describe your video"
            />
            <Link
              href="/login?callbackUrl=/dashboard"
              className="shrink-0 rounded-xl bg-accent px-5 py-3 text-sm font-semibold text-accent-foreground btn-accent-glow transition-all hover:bg-accent-hover active:scale-95"
            >
              Generate
            </Link>
          </div>
        </div>
        <p className="mt-3 text-xs text-text-muted">
          Try: <span className="text-text-secondary">&quot;Create an energetic LinkedIn intro about our new feature&quot;</span>
        </p>
      </motion.div>

      {/* Video Studio Canvas Preview */}
      <motion.div
        className="relative w-full max-w-4xl overflow-hidden rounded-3xl border border-white/[0.08] bg-surface/60 p-2 backdrop-blur-2xl shadow-2xl"
        initial={shouldReduceMotion ? false : { opacity: 0, y: 30, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ type: "spring", stiffness: 200, damping: 22, delay: 0.35 }}
      >
        <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-surface-secondary/80 flex flex-col items-center justify-center gap-4 text-text-muted group">
          {/* Subtle grid pattern / sheen */}
          <div
            className="absolute inset-0 opacity-20 bg-[radial-gradient(#8b5cf6_1px,transparent_1px)] [background-size:16px_16px]"
            aria-hidden="true"
          />

          <motion.div
            className="relative z-10 flex h-20 w-20 items-center justify-center rounded-full border border-white/[0.1] bg-surface/90 shadow-2xl backdrop-blur-md transition-all duration-300 group-hover:scale-110 group-hover:border-accent/50 group-hover:shadow-[0_0_30px_rgba(139,92,246,0.3)]"
            whileHover={{ scale: 1.12 }}
            whileTap={{ scale: 0.95 }}
          >
            <svg
              className="h-8 w-8 text-accent ml-1 transition-transform group-hover:scale-105"
              fill="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path d="M8 5v14l11-7z" />
            </svg>
          </motion.div>

          <p className="relative z-10 text-sm font-medium text-text-secondary tracking-wide">
            Your generated presenter video will render here
          </p>
        </div>
      </motion.div>
    </section>
  );
}

