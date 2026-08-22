"use client";

import { useState } from "react";
import { SceneCard } from "@/components/scenes/SceneCard";
import { SceneDetail } from "@/components/scenes/SceneDetail";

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

type SceneEditorProps = {
  scenes: Scene[];
  onScenesUpdated: (scenes: Scene[]) => void;
};

export function SceneEditor({ scenes, onScenesUpdated }: SceneEditorProps) {
  const [selectedSceneId, setSelectedSceneId] = useState<string | null>(
    scenes[0]?.id || null
  );

  const selectedScene = scenes.find((s) => s.id === selectedSceneId);

  function handleSceneUpdated(updatedScene: Scene) {
    const updatedScenes = scenes.map((s) =>
      s.id === updatedScene.id ? updatedScene : s
    );
    onScenesUpdated(updatedScenes);
  }

  function handleSceneDeleted(sceneId: string) {
    const updatedScenes = scenes.filter((s) => s.id !== sceneId);
    onScenesUpdated(updatedScenes);
    setSelectedSceneId(updatedScenes[0]?.id || null);
  }

  const totalDuration = scenes.reduce((acc, s) => acc + s.duration, 0);

  return (
    <div className="flex h-full gap-4">
      <div className="w-64 shrink-0 space-y-2 overflow-y-auto">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-sm font-semibold text-text-primary">
            Scenes ({scenes.length})
          </h2>
          <span className="text-xs text-text-muted">
            {totalDuration.toFixed(0)}s total
          </span>
        </div>
        {scenes.map((scene) => (
          <SceneCard
            key={scene.id}
            scene={scene}
            isActive={scene.id === selectedSceneId}
            onClick={() => setSelectedSceneId(scene.id)}
          />
        ))}
      </div>

      <div className="flex-1 overflow-y-auto rounded-2xl border border-border bg-surface p-4">
        {selectedScene ? (
          <SceneDetail
            key={selectedScene.id}
            scene={selectedScene}
            onUpdated={handleSceneUpdated}
            onDeleted={handleSceneDeleted}
          />
        ) : (
          <div className="flex h-full items-center justify-center">
            <p className="text-text-secondary">Select a scene to edit</p>
          </div>
        )}
      </div>
    </div>
  );
}
