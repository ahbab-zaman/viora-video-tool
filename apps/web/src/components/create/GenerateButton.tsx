"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { useCreateWorkspace } from "@/components/create/CreateWorkspaceContext";
import { startGeneration } from "@/actions/generation";

export function GenerateButton() {
  const {
    projectId,
    scriptId,
    scenes,
    presenterPhotoUrl,
    voiceId,
    speakingStyle,
    videoDuration,
  } = useCreateWorkspace();
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const canGenerate =
    projectId &&
    scriptId &&
    scenes.length > 0 &&
    presenterPhotoUrl &&
    voiceId;

  async function handleGenerate() {
    if (!canGenerate || isGenerating) return;

    setIsGenerating(true);
    setError(null);

    try {
      const result = await startGeneration({
        projectId,
        scriptId,
        presenterPhotoUrl,
        voiceId,
        speakingStyle,
        videoDuration,
      });

      if (result.success && result.data) {
        window.location.href = `/generation/${result.data.jobId}`;
      } else {
        setError(result.error || "Failed to start generation");
      }
    } catch (err) {
      console.error("[GenerateButton]", err);
      setError("Something went wrong. Please try again.");
    } finally {
      setIsGenerating(false);
    }
  }

  return (
    <div className="flex items-center gap-3">
      {error && (
        <p className="text-xs text-error">{error}</p>
      )}
      <motion.button
        type="button"
        onClick={handleGenerate}
        disabled={!canGenerate || isGenerating}
        className="flex items-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-medium text-accent-foreground transition-all hover:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-50"
        whileHover={shouldReduceMotion || !canGenerate || isGenerating ? undefined : { scale: 1.02 }}
        whileTap={shouldReduceMotion || !canGenerate || isGenerating ? undefined : { scale: 0.98 }}
        animate={
          isGenerating
            ? shouldReduceMotion
              ? undefined
              : { boxShadow: ["0 0 0 0 rgba(99, 102, 241, 0)", "0 0 0 8px rgba(99, 102, 241, 0.15)", "0 0 0 0 rgba(99, 102, 241, 0)"] }
            : undefined
        }
        transition={isGenerating ? { duration: 1.5, repeat: Infinity } : undefined}
      >
        {isGenerating ? (
          <>
            <div className="h-4 w-4 animate-spin rounded-full border-2 border-accent-foreground border-t-transparent" />
            <span>Generating...</span>
          </>
        ) : (
          <>
            <span aria-hidden="true">✦</span>
            <span>Generate Video</span>
          </>
        )}
      </motion.button>
    </div>
  );
}
