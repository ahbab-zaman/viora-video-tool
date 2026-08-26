"use client";

import { useState } from "react";
import { useCreateWorkspace } from "@/components/create/CreateWorkspaceContext";

export function VideoCanvas() {
  const { presenterPhotoUrl, voiceId, videoDuration, speakingStyle, setActiveMobileTab } = useCreateWorkspace();
  const [aspectRatio, setAspectRatio] = useState<"9:16" | "1:1" | "16:9">("9:16");

  const aspectClass = {
    "9:16": "aspect-[9/16] max-w-[280px] sm:max-w-[320px] max-h-[70vh]",
    "1:1": "aspect-square max-w-[320px] sm:max-w-[380px] max-h-[60vh]",
    "16:9": "aspect-[16/9] max-w-[480px] sm:max-w-[560px] max-h-[50vh]",
  }[aspectRatio];

  return (
    <div className="flex h-full min-h-0 flex-col bg-background/40">
      {/* Canvas Top Bar */}
      <div className="flex items-center justify-between border-b border-border/80 px-4 py-3 shrink-0 bg-surface/30 backdrop-blur-md">
        <div className="flex items-center gap-2">
          <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-accent/15 text-accent text-xs">
            🎬
          </span>
          <h2 className="text-xs font-semibold text-text-primary uppercase tracking-wider">
            Video Canvas
          </h2>
        </div>

        {/* Aspect Ratio Selector */}
        <div className="flex items-center gap-1 rounded-xl bg-surface-secondary/80 p-1 border border-white/[0.06]">
          {(["9:16", "1:1", "16:9"] as const).map((ratio) => (
            <button
              key={ratio}
              type="button"
              onClick={() => setAspectRatio(ratio)}
              className={`rounded-lg px-2 py-1 text-[11px] font-medium transition-all ${
                aspectRatio === ratio
                  ? "bg-accent text-accent-foreground font-semibold shadow-sm"
                  : "text-text-muted hover:text-text-primary hover:bg-surface-hover"
              }`}
            >
              {ratio}
            </button>
          ))}
        </div>
      </div>

      {/* Canvas Viewport */}
      <div className="flex-1 min-h-0 overflow-y-auto no-scrollbar flex items-center justify-center p-4 sm:p-6">
        <div className="relative flex flex-col items-center justify-center w-full max-w-full">
          {/* Main Video Frame */}
          <div
            className={`relative w-full ${aspectClass} rounded-3xl border border-white/[0.12] bg-surface shadow-2xl overflow-hidden flex flex-col items-center justify-center transition-all duration-300 group`}
          >
            {presenterPhotoUrl ? (
              <div className="relative w-full h-full">
                <img
                  src={presenterPhotoUrl}
                  alt="Presenter avatar"
                  className="w-full h-full object-cover"
                />

                {/* Subtle gradient vignette */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20 pointer-events-none" />

                {/* Video Info Badges */}
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between pointer-events-none">
                  <div className="flex items-center gap-1.5 rounded-full bg-black/60 backdrop-blur-md px-2.5 py-1 border border-white/10 text-[10px] text-text-primary font-medium">
                    <span className="h-1.5 w-1.5 rounded-full bg-success animate-pulse" />
                    <span>Presenter ready</span>
                  </div>
                  <div className="rounded-full bg-black/60 backdrop-blur-md px-2 py-0.5 border border-white/10 text-[10px] text-text-muted">
                    {videoDuration}s
                  </div>
                </div>
              </div>
            ) : (
              <div
                onClick={() => setActiveMobileTab("settings")}
                className="flex flex-col items-center justify-center p-6 text-center cursor-pointer hover:bg-surface-hover/40 transition-colors w-full h-full"
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-surface-secondary border border-white/[0.08] text-text-muted mb-3 group-hover:scale-105 group-hover:border-accent/40 group-hover:text-accent transition-all">
                  <span className="text-2xl">👤</span>
                </div>
                <p className="text-sm font-semibold text-text-primary">
                  No Presenter Photo
                </p>
                <p className="mt-1 max-w-[200px] text-xs text-text-muted">
                  Click to choose or upload an avatar in Settings
                </p>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveMobileTab("settings");
                  }}
                  className="mt-4 rounded-xl bg-accent/15 border border-accent/30 px-3 py-1.5 text-xs font-semibold text-accent hover:bg-accent/25 transition-colors"
                >
                  Configure Presenter →
                </button>
              </div>
            )}
          </div>

          {/* Quick config chips */}
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
            <span className="rounded-full bg-surface-secondary/90 border border-white/[0.06] px-3 py-1 text-[11px] text-text-secondary">
              Voice: <strong className="text-text-primary font-medium">{voiceId ? voiceId.replace("en_us_", "") : "Default"}</strong>
            </span>
            <span className="rounded-full bg-surface-secondary/90 border border-white/[0.06] px-3 py-1 text-[11px] text-text-secondary">
              Style: <strong className="text-text-primary font-medium capitalize">{speakingStyle}</strong>
            </span>
            <span className="rounded-full bg-surface-secondary/90 border border-white/[0.06] px-3 py-1 text-[11px] text-text-secondary">
              Duration: <strong className="text-text-primary font-medium">{videoDuration}s</strong>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
