"use client";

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

type SceneCardProps = {
  scene: Scene;
  isActive: boolean;
  onClick: () => void;
};

export function SceneCard({ scene, isActive, onClick }: SceneCardProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`w-full rounded-xl border p-4 text-left transition-all ${
        isActive
          ? "border-accent bg-accent/5"
          : "border-border bg-surface hover:border-accent/30 hover:bg-surface-hover"
      }`}
    >
      <div className="flex items-center justify-between">
        <span className="text-xs font-medium text-text-secondary">
          Scene {scene.order}
        </span>
        <span className="text-xs text-text-muted">{scene.duration}s</span>
      </div>
      <p className="mt-2 line-clamp-2 text-sm text-text-primary">
        {scene.text}
      </p>
      <div className="mt-2 flex flex-wrap gap-1">
        <span className="rounded-full bg-accent/10 px-2 py-0.5 text-xs text-accent">
          {scene.emotion}
        </span>
        <span className="rounded-full bg-surface-secondary px-2 py-0.5 text-xs text-text-secondary">
          {scene.speakingStyle}
        </span>
      </div>
    </button>
  );
}
