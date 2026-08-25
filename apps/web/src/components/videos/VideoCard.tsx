"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { deleteVideo, duplicateVideo } from "@/actions/videos";

type Video = {
  id: string;
  title: string;
  cloudinaryUrl: string;
  thumbnailUrl: string | null;
  duration: number | null;
  status: string;
  createdAt: Date;
  project: { name: string };
};

type VideoCardProps = {
  video: Video;
  onDeleted: (id: string) => void;
  onDuplicated: (video: Video) => void;
};

function formatDuration(seconds: number | null): string {
  if (!seconds) return "--:--";
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
}

function formatDate(date: Date): string {
  return new Date(date).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function VideoCard({ video, onDeleted, onDuplicated }: VideoCardProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isDuplicating, setIsDuplicating] = useState(false);
  const [isDuplicated, setIsDuplicated] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (isDuplicated) {
      const timer = setTimeout(() => {
        setIsDuplicated(false);
        setIsMenuOpen(false);
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, [isDuplicated]);

  async function handleDelete() {
    setIsDeleting(true);
    const result = await deleteVideo(video.id);
    if (result.success) {
      onDeleted(video.id);
    }
    setIsDeleting(false);
    setIsMenuOpen(false);
  }

  async function handleDuplicate() {
    setIsDuplicating(true);
    const result = await duplicateVideo(video.id);
    if (result.success && result.data) {
      onDuplicated(result.data);
      setIsDuplicating(false);
      setIsDuplicated(true);
    } else {
      setIsDuplicating(false);
      setIsMenuOpen(false);
    }
  }

  return (
    <div className="group relative rounded-2xl border border-border bg-surface transition-all hover:border-accent/30 hover:bg-surface-hover">
      <a
        href={video.cloudinaryUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="block"
      >
        <div className="relative aspect-video overflow-hidden rounded-t-2xl bg-surface-secondary">
          {video.thumbnailUrl ? (
            <img
              src={video.thumbnailUrl}
              alt={video.title}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full items-center justify-center">
              <span className="text-3xl text-text-muted" aria-hidden="true">
                ▶
              </span>
            </div>
          )}
          <div className="absolute bottom-2 right-2 rounded bg-black/70 px-1.5 py-0.5 text-xs text-white">
            {formatDuration(video.duration)}
          </div>
        </div>
      </a>

      <div className="p-4">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0 flex-1">
            <h3 className="truncate text-sm font-medium text-text-primary">
              {video.title}
            </h3>
            <p className="mt-0.5 text-xs text-text-muted">
              {video.project.name} · {formatDate(video.createdAt)}
            </p>
          </div>

          <div className="relative">
            <button
              type="button"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="rounded p-1 text-text-muted transition-colors hover:bg-surface-secondary hover:text-text-primary"
              aria-label="Video actions"
            >
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v.01M12 12v.01M12 19v.01" />
              </svg>
            </button>

            <AnimatePresence>
              {isMenuOpen && (
                <>
                  <div
                    className="fixed inset-0 z-10"
                    onClick={() => setIsMenuOpen(false)}
                  />
                  <motion.div
                    className="absolute right-0 top-full z-20 mt-1 w-40 rounded-xl border border-border bg-surface py-1 shadow-lg"
                    initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.95, y: -4 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={shouldReduceMotion ? undefined : { opacity: 0, scale: 0.95, y: -4 }}
                    transition={{ duration: 0.15 }}
                  >
                    <a
                      href={video.cloudinaryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex w-full items-center gap-2 px-3 py-2 text-sm text-text-primary hover:bg-surface-hover"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      Watch
                    </a>
                    <a
                      href={video.cloudinaryUrl}
                      download
                      className="flex w-full items-center gap-2 px-3 py-2 text-sm text-text-primary hover:bg-surface-hover"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      Download
                    </a>
                    <button
                      type="button"
                      onClick={handleDuplicate}
                      disabled={isDuplicating || isDuplicated}
                      className="flex w-full items-center gap-2 px-3 py-2 text-sm text-text-primary hover:bg-surface-hover disabled:opacity-50"
                    >
                      <AnimatePresence mode="wait">
                        {isDuplicating ? (
                          <motion.span
                            key="duplicating"
                            initial={shouldReduceMotion ? false : { opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={shouldReduceMotion ? undefined : { opacity: 0 }}
                            className="flex items-center gap-2"
                          >
                            <div className="h-3 w-3 animate-spin rounded-full border-2 border-text-primary border-t-transparent" />
                            Duplicating...
                          </motion.span>
                        ) : isDuplicated ? (
                          <motion.span
                            key="duplicated"
                            initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={shouldReduceMotion ? undefined : { opacity: 0 }}
                            className="flex items-center gap-2 text-success"
                          >
                            <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                            </svg>
                            Duplicated
                          </motion.span>
                        ) : (
                          <motion.span
                            key="idle"
                            initial={shouldReduceMotion ? false : { opacity: 0 }}
                            animate={{ opacity: 1 }}
                          >
                            Duplicate
                          </motion.span>
                        )}
                      </AnimatePresence>
                    </button>
                    <button
                      type="button"
                      onClick={handleDelete}
                      disabled={isDeleting}
                      className="flex w-full items-center gap-2 px-3 py-2 text-sm text-error hover:bg-surface-hover disabled:opacity-50"
                    >
                      {isDeleting ? "Deleting..." : "Delete"}
                    </button>
                  </motion.div>
                </>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
