"use client";

import { useState } from "react";
import { useCreateWorkspace } from "@/components/create/CreateWorkspaceContext";

export function GenerateButton() {
  const { projectId, scenes, presenterPhotoUrl, voiceId } = useCreateWorkspace();
  const [isGenerating, setIsGenerating] = useState(false);

  const canGenerate = projectId && scenes.length > 0 && presenterPhotoUrl && voiceId;

  async function handleGenerate() {
    if (!canGenerate || isGenerating) return;

    setIsGenerating(true);

    try {
      const response = await fetch("/api/generation/start", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          projectId,
          scriptId: null,
        }),
      });

      const data = await response.json();

      if (data.success) {
        window.location.href = `/generation/${data.data.jobId}`;
      }
    } catch (error) {
      console.error("[GenerateButton]", error);
    } finally {
      setIsGenerating(false);
    }
  }

  return (
    <button
      type="button"
      onClick={handleGenerate}
      disabled={!canGenerate || isGenerating}
      className="flex items-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-medium text-accent-foreground transition-all hover:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-50"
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
    </button>
  );
}
