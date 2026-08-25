"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { createProject } from "@/actions/projects";

export function CreateProjectButton() {
  const [isOpen, setIsOpen] = useState(false);
  const [name, setName] = useState("");
  const [isCreating, setIsCreating] = useState(false);
  const [isCreated, setIsCreated] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (isCreated) {
      const timer = setTimeout(() => {
        setIsCreated(false);
        setIsOpen(false);
      }, 1200);
      return () => clearTimeout(timer);
    }
  }, [isCreated]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || isCreating) return;

    setIsCreating(true);
    const result = await createProject(name.trim());
    setIsCreating(false);

    if (result.success) {
      setName("");
      setIsCreated(true);
    }
  }

  if (!isOpen) {
    return (
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="rounded-md bg-accent px-4 py-2 text-sm font-medium text-accent-foreground transition-colors hover:bg-accent-hover"
      >
        New project
      </button>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex items-center gap-2">
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Project name"
        className="rounded-md border border-border bg-surface px-3 py-2 text-sm text-text-primary placeholder-text-muted focus:outline-none focus:ring-1 focus:ring-accent"
        autoFocus
      />
      <motion.button
        type="submit"
        disabled={!name.trim() || isCreating || isCreated}
        className="rounded-md bg-accent px-4 py-2 text-sm font-medium text-accent-foreground transition-colors hover:bg-accent-hover disabled:opacity-50"
        whileTap={shouldReduceMotion || !name.trim() || isCreating || isCreated ? undefined : { scale: 0.95 }}
      >
        <AnimatePresence mode="wait">
          {isCreating ? (
            <motion.span
              key="creating"
              initial={shouldReduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0 }}
              className="flex items-center gap-2"
            >
              <div className="h-3 w-3 animate-spin rounded-full border-2 border-accent-foreground border-t-transparent" />
              Creating...
            </motion.span>
          ) : isCreated ? (
            <motion.span
              key="created"
              initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0 }}
              className="flex items-center gap-1.5"
            >
              <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
              Created
            </motion.span>
          ) : (
            <motion.span
              key="idle"
              initial={shouldReduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              Create
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>
      <button
        type="button"
        onClick={() => {
          setIsOpen(false);
          setName("");
        }}
        className="rounded-md px-4 py-2 text-sm font-medium text-text-secondary transition-colors hover:bg-surface-hover hover:text-text-primary"
      >
        Cancel
      </button>
    </form>
  );
}
