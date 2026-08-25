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
        <p className="text-xs text-error font-medium">{error}</p>
      )}
      <motion.button
        type="button"
        onClick={handleGenerate}
        disabled={!canGenerate || isGenerating}
        className={`relative flex items-center gap-2.5 rounded-xl px-5 py-2.5 text-sm font-semibold text-accent-foreground transition-all duration-200 ${
          canGenerate && !isGenerating
            ? "bg-accent btn-accent-glow hover:bg-accent-hover cursor-pointer"
            : "bg-surface-secondary border border-white/[0.08] text-text-muted cursor-not-allowed opacity-60"
        }`}
        whileHover={shouldReduceMotion || !canGenerate || isGenerating ? undefined : { scale: 1.02 }}
        whileTap={shouldReduceMotion || !canGenerate || isGenerating ? undefined : { scale: 0.97 }}
        animate={
          isGenerating
            ? shouldReduceMotion
              ? undefined
              : { boxShadow: ["0 0 0 0 rgba(139, 92, 246, 0)", "0 0 0 10px rgba(139, 92, 246, 0.2)", "0 0 0 0 rgba(139, 92, 246, 0)"] }
            : undefined
        }
        transition={isGenerating ? { duration: 1.5, repeat: Infinity } : undefined}
      >
        {isGenerating ? (
          <>
            <div className="h-4 w-4 animate-spin rounded-full border-2 border-accent-foreground border-t-transparent" />
            <span>Generating Video...</span>
          </>
        ) : (
          <>
            <span className="text-base text-accent-soft" aria-hidden="true">✦</span>
            <span>Generate Video</span>
          </>
        )}
      </motion.button>
    </div>
  );
}

