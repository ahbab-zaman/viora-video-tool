import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, useReducedMotion } from "motion/react";
import { useCreateWorkspace } from "@/components/create/CreateWorkspaceContext";
import { startGeneration } from "@/actions/generation";
import { ensureScriptAndScenes } from "@/actions/workspace";

export function GenerateButton() {
  const router = useRouter();
  const {
    projectId,
    scriptId,
    scriptContent,
    scenes,
    presenterPhotoUrl,
    voiceId,
    speakingStyle,
    videoDuration,
    setScriptId,
    setScenes,
    setActiveMobileTab,
  } = useCreateWorkspace();
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const effectiveVoiceId = voiceId || "en_us_amy";
  const hasPhoto = Boolean(presenterPhotoUrl);

  async function handleGenerate() {
    if (isGenerating) return;

    if (!projectId) {
      setError("Project not initialized");
      return;
    }

    if (!hasPhoto) {
      setError("Please add a presenter photo in Settings first");
      setActiveMobileTab("settings");
      return;
    }

    setIsGenerating(true);
    setError(null);

    try {
      let activeScriptId = scriptId;

      // Ensure script & scenes exist in DB
      if (!activeScriptId || scenes.length === 0) {
        const setupResult = await ensureScriptAndScenes(projectId, scriptContent);
        if (setupResult.success && setupResult.data) {
          activeScriptId = setupResult.data.scriptId;
          setScriptId(setupResult.data.scriptId);
          setScenes(setupResult.data.scenes);
        } else {
          setError(setupResult.error || "Failed to setup script");
          setIsGenerating(false);
          return;
        }
      }

      const result = await startGeneration({
        projectId,
        scriptId: activeScriptId!,
        presenterPhotoUrl: presenterPhotoUrl!,
        voiceId: effectiveVoiceId,
        speakingStyle,
        videoDuration,
      });

      if (result.success && result.data) {
        router.push(`/generation/${result.data.jobId}`);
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
    <div className="flex items-center gap-2">
      {error && (
        <p className="hidden sm:block text-[11px] text-error font-medium max-w-[200px] truncate" title={error}>
          {error}
        </p>
      )}
      <motion.button
        type="button"
        onClick={handleGenerate}
        disabled={isGenerating}
        className={`relative flex items-center gap-2 rounded-xl px-3.5 py-2 sm:px-5 sm:py-2.5 text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer ${
          hasPhoto && !isGenerating
            ? "bg-accent text-accent-foreground btn-accent-glow hover:bg-accent-hover shadow-lg"
            : "bg-surface-secondary border border-white/[0.08] text-text-secondary hover:text-text-primary hover:border-accent/40"
        }`}
        whileHover={shouldReduceMotion || isGenerating ? undefined : { scale: 1.02 }}
        whileTap={shouldReduceMotion || isGenerating ? undefined : { scale: 0.97 }}
      >
        {isGenerating ? (
          <>
            <div className="h-3.5 w-3.5 sm:h-4 sm:w-4 animate-spin rounded-full border-2 border-accent-foreground border-t-transparent" />
            <span>Generating...</span>
          </>
        ) : (
          <>
            <span className="text-xs sm:text-base text-accent-soft" aria-hidden="true">✦</span>
            <span>Generate Video</span>
          </>
        )}
      </motion.button>
    </div>
  );
}

