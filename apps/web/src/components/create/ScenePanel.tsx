"use client";

import { useCreateWorkspace } from "@/components/create/CreateWorkspaceContext";

type Scene = {
  id: string;
  order: number;
  text: string;
  duration: number;
  emotion: string;
  speakingStyle: string;
  gesture: string;
  pose: string;
};

const EMOTION_BADGES: Record<string, string> = {
  neutral: "bg-border text-text-secondary",
  happy: "bg-success/10 text-success",
  excited: "bg-warning/10 text-warning",
  professional: "bg-accent/10 text-accent-soft",
  energetic: "bg-warning/10 text-warning",
  calm: "bg-success/10 text-success",
  serious: "bg-border text-text-secondary",
  friendly: "bg-success/10 text-success",
  confident: "bg-accent/10 text-accent-soft",
};

export function ScenePanel() {
  const { scenes } = useCreateWorkspace();

  const totalDuration = scenes.reduce((acc, s) => acc + s.duration, 0);

  if (scenes.length === 0) {
    return null;
  }

  return (
    <div className="border-t border-border bg-surface-secondary">
      <div className="flex items-center justify-between px-4 py-2">
        <div className="flex items-center gap-3">
          <h3 className="text-xs font-medium uppercase tracking-wider text-text-muted">
            Script Scenes
          </h3>
          <span className="rounded-full bg-border px-2 py-0.5 text-xs text-text-secondary">
            {scenes.length} scene{scenes.length !== 1 ? "s" : ""}
          </span>
        </div>
        <span className="text-xs text-text-muted">
          {totalDuration.toFixed(0)}s total
        </span>
      </div>

      <div className="flex gap-2 overflow-x-auto px-4 pb-3">
        {scenes.map((scene) => (
          <div
            key={scene.id}
            className="flex w-48 shrink-0 flex-col rounded-xl border border-border bg-surface p-3"
          >
            <div className="mb-2 flex items-center justify-between">
              <span className="text-xs font-medium text-text-secondary">
                Scene {scene.order}
              </span>
              <span className="text-xs text-text-muted">{scene.duration}s</span>
            </div>
            <p className="line-clamp-2 text-xs text-text-primary">{scene.text}</p>
            <div className="mt-2 flex flex-wrap gap-1">
              <span
                className={`rounded-full px-2 py-0.5 text-[10px] font-medium ${
                  EMOTION_BADGES[scene.emotion] || "bg-border text-text-secondary"
                }`}
              >
                {scene.emotion}
              </span>
              <span className="rounded-full bg-border px-2 py-0.5 text-[10px] font-medium text-text-secondary">
                {scene.gesture}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
