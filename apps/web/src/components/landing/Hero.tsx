"use client";

import Link from "next/link";
import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";

export function Hero() {
  const [prompt, setPrompt] = useState("");
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative flex flex-col items-center justify-center gap-12 px-6 pb-20 pt-32 text-center">
      <div className="space-y-6">
        <motion.h1
          className="text-4xl font-bold leading-tight text-text-primary sm:text-5xl lg:text-6xl"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          Create AI presenter videos
          <br />
          from a single photo
        </motion.h1>
        <motion.p
          className="mx-auto max-w-2xl text-lg text-text-secondary"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          Upload a portrait photo, describe what you want to say, and Viora
          generates a professional talking-head video — no camera, no recording,
          no editing required.
        </motion.p>
      </div>

      <motion.div
        className="w-full max-w-2xl"
        initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        <div className="relative rounded-xl border border-border bg-surface/80 p-2 backdrop-blur-md">
          <div className="flex items-center gap-3 px-4">
            <span className="text-accent text-lg" aria-hidden="true">
              ✦
            </span>
            <input
              type="text"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder='Create a 30-second product demo for my SaaS...'
              className="flex-1 bg-transparent py-3 text-sm text-text-primary placeholder-text-muted focus:outline-none"
              aria-label="Describe your video"
            />
            <Link
              href="/login?callbackUrl=/dashboard"
              className="shrink-0 rounded-md bg-accent px-4 py-2 text-sm font-medium text-accent-foreground transition-colors hover:bg-accent-hover"
            >
              Generate
            </Link>
          </div>
        </div>
        <p className="mt-3 text-xs text-text-muted">
          Try: &quot;Create an energetic LinkedIn intro about our new
          feature&quot;
        </p>
      </motion.div>

      <motion.div
        className="relative w-full max-w-3xl overflow-hidden rounded-2xl border border-border bg-surface"
        initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
      >
        <div className="aspect-video w-full bg-surface-secondary">
          <div className="flex h-full flex-col items-center justify-center gap-4 text-text-muted">
            <div className="flex h-16 w-16 items-center justify-center rounded-full border border-border bg-surface">
              <svg
                className="h-6 w-6 text-text-secondary"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <p className="text-sm">
              Your generated video will appear here
            </p>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
