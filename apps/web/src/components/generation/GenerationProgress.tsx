"use client";

import { useEffect, useState, useRef } from "react";
import Link from "next/link";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";

type ProgressEvent = {
  jobId: string;
  status: string;
  videoUrl?: string;
  videoId?: string;
  error?: string;
  timestamp: number;
};

const STEP_LABELS: Record<string, string> = {
  queued: "Queued",
  processing_script: "Preparing script",
  generating_voice: "Generating voice",
  generating_avatar: "Creating presenter",
  rendering: "Rendering video",
  uploading: "Uploading video",
  completed: "Video ready",
  failed: "Generation failed",
};

const PIPELINE_STEPS = [
  "processing_script",
  "generating_voice",
  "generating_avatar",
  "rendering",
  "uploading",
];

type GenerationProgressProps = {
  jobId: string;
  initialStatus: string;
  projectName: string;
  projectId: string;
};

export function GenerationProgress({
  jobId,
  initialStatus,
  projectName,
  projectId,
}: GenerationProgressProps) {
  const [status, setStatus] = useState(initialStatus);
  const [error, setError] = useState<string | null>(null);
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [connectionError, setConnectionError] = useState<string | null>(null);
  const eventSourceRef = useRef<EventSource | null>(null);
  const retriesRef = useRef(0);
  const retryTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (initialStatus === "completed" || initialStatus === "failed") return;

    const MAX_RETRIES = 5;

    function connect() {
      // Clean up any existing connection before opening a new one
      if (eventSourceRef.current) {
        eventSourceRef.current.close();
        eventSourceRef.current = null;
      }

      console.log(
        `[GenerationProgress] Connecting to SSE (attempt ${retriesRef.current + 1})`,
      );

      const es = new EventSource(`/api/jobs/${jobId}/progress`);
      eventSourceRef.current = es;

      es.onmessage = (event) => {
        // Successful message resets the retry counter
        retriesRef.current = 0;
        setConnectionError(null);

        try {
          const data: ProgressEvent = JSON.parse(event.data);
          console.log("[GenerationProgress] SSE event:", data);
          setStatus(data.status);
          setError(data.error ?? null);
          if (data.videoUrl) setVideoUrl(data.videoUrl);
        } catch {
          console.error(
            "[GenerationProgress] Failed to parse SSE event:",
            event.data,
          );
        }
      };

      es.onerror = () => {
        es.close();
        eventSourceRef.current = null;

        if (retriesRef.current < MAX_RETRIES) {
          const delay = Math.min(1000 * 2 ** retriesRef.current, 30_000);
          retriesRef.current += 1;
          console.warn(
            `[GenerationProgress] SSE error. Reconnecting in ${delay}ms (attempt ${retriesRef.current}/${MAX_RETRIES})`,
          );
          retryTimerRef.current = setTimeout(connect, delay);
        } else {
          console.error(
            "[GenerationProgress] SSE failed after max retries. Giving up.",
          );
          setConnectionError(
            "Lost connection to the server. Refresh the page to check progress.",
          );
        }
      };
    }

    connect();

    return () => {
      if (retryTimerRef.current) clearTimeout(retryTimerRef.current);
      if (eventSourceRef.current) {
        eventSourceRef.current.close();
        eventSourceRef.current = null;
      }
    };
  }, [jobId, initialStatus]);

  const currentStepIndex = PIPELINE_STEPS.indexOf(status);
  const isCompleted = status === "completed";
  const isFailed = status === "failed";
  const isRunning = !isCompleted && !isFailed;

  return (
    <div className="mx-auto max-w-2xl space-y-8">
      <div>
        <Link
          href={`/projects/${projectId}`}
          className="text-sm text-text-secondary hover:text-text-primary"
        >
          ← Back to {projectName}
        </Link>
        <h1 className="mt-2 text-2xl font-semibold text-text-primary">
          {isCompleted
            ? "Video ready"
            : isFailed
              ? "Generation failed"
              : "Generating video"}
        </h1>
      </div>

      {connectionError && (
        <div className="rounded-2xl border border-border bg-surface p-4 text-sm text-yellow-600 dark:text-yellow-400">
          ⚠️ {connectionError}
        </div>
      )}

      <div className="rounded-2xl border border-border bg-surface p-6">
        <h2 className="mb-4 text-base font-semibold text-text-primary">
          Pipeline progress
        </h2>
        <div className="space-y-3">
          {PIPELINE_STEPS.map((step, index) => {
            const isDone = currentStepIndex > index || isCompleted;
            const isCurrent = status === step && isRunning;

            return (
              <motion.div
                key={step}
                className="flex items-center gap-3"
                initial={shouldReduceMotion ? false : { opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
              >
                <motion.div
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-medium ${
                    isDone
                      ? "bg-success/10 text-success"
                      : isCurrent
                        ? "bg-accent/10 text-accent"
                        : "bg-surface-secondary text-text-muted"
                  }`}
                  animate={
                    isCurrent && !shouldReduceMotion
                      ? { scale: [1, 1.1, 1] }
                      : undefined
                  }
                  transition={
                    isCurrent ? { duration: 1.5, repeat: Infinity } : undefined
                  }
                >
                  <AnimatePresence mode="wait">
                    {isDone ? (
                      <motion.span
                        key="check"
                        initial={shouldReduceMotion ? false : { scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: "spring", stiffness: 300, damping: 20 }}
                      >
                        ✓
                      </motion.span>
                    ) : (
                      <motion.span key="number">{index + 1}</motion.span>
                    )}
                  </AnimatePresence>
                </motion.div>
                <span
                  className={`text-sm ${
                    isDone
                      ? "text-text-primary"
                      : isCurrent
                        ? "text-accent"
                        : "text-text-muted"
                  }`}
                >
                  {STEP_LABELS[step] || step}
                </span>
                {isCurrent && (
                  <div className="ml-auto h-4 w-4 animate-spin rounded-full border-2 border-accent border-t-transparent" />
                )}
              </motion.div>
            );
          })}
        </div>
      </div>

      <AnimatePresence>
        {isFailed && (
          <motion.div
            className="rounded-2xl border border-border bg-surface p-6"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0, y: -20 }}
          >
            <h2 className="mb-2 text-base font-semibold text-text-primary">
              What happened?
            </h2>
            <p className="mb-4 text-sm text-text-secondary">
              {error || "An unexpected error occurred during generation."}
            </p>
            <p className="mb-4 text-sm text-text-muted">
              Your project and script are safe. You can try generating again.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href={`/create?project=${projectId}`}
                className="rounded-md bg-accent px-4 py-2 text-sm font-medium text-accent-foreground transition-colors hover:bg-accent-hover"
              >
                Try again
              </Link>
              <Link
                href={`/projects/${projectId}`}
                className="rounded-md border border-border px-4 py-2 text-sm font-medium text-text-primary transition-colors hover:bg-surface-hover"
              >
                View project
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isCompleted && (
          <motion.div
            className="rounded-2xl border border-border bg-surface p-6"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0, y: -20 }}
          >
            <h2 className="mb-4 text-base font-semibold text-text-primary">
              What&apos;s next?
            </h2>
            <div className="flex flex-wrap gap-3">
              {videoUrl && (
                <a
                  href={videoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-md bg-accent px-4 py-2 text-sm font-medium text-accent-foreground transition-colors hover:bg-accent-hover"
                >
                  Watch video
                </a>
              )}
              <Link
                href="/videos"
                className="rounded-md border border-border px-4 py-2 text-sm font-medium text-text-primary transition-colors hover:bg-surface-hover"
              >
                Video Library
              </Link>
              <Link
                href={`/create?project=${projectId}`}
                className="rounded-md border border-border px-4 py-2 text-sm font-medium text-text-primary transition-colors hover:bg-surface-hover"
              >
                Create another video
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {isRunning && (
        <p className="text-center text-sm text-text-muted">
          You can safely leave this page. The generation will continue in the
          background.
        </p>
      )}
    </div>
  );
}
