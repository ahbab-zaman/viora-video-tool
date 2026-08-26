"use client";

import { useState, useEffect } from "react";
import { motion, useReducedMotion } from "motion/react";
import { useCreateWorkspace } from "@/components/create/CreateWorkspaceContext";
import { updateScene, deleteScene } from "@/actions/scenes";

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

type Tab = "script" | "scenes";

const emotions = [
  "neutral", "happy", "excited", "professional", "energetic",
  "calm", "serious", "friendly", "confident",
];

const speakingStyles = [
  "normal", "fast", "slow", "conversational", "formal",
  "enthusiastic", "storytelling",
];

const poses = ["center", "left", "right"];

function ScriptView({ content }: { content: string }) {
  if (!content) {
    return (
      <div className="flex h-full items-center justify-center p-6 text-center">
        <p className="text-xs text-text-muted">
          No script yet. Chat with the AI assistant to draft one.
        </p>
      </div>
    );
  }

  return (
    <div className="h-full overflow-y-auto no-scrollbar p-4">
      <div className="rounded-2xl border border-white/[0.06] bg-surface/70 p-4">
        <p className="whitespace-pre-wrap text-xs leading-relaxed text-text-primary">
          {content}
        </p>
      </div>
    </div>
  );
}

function SceneDetailView({
  scene,
  onUpdated,
  onDeleted,
}: {
  scene: Scene;
  onUpdated: (scene: Scene) => void;
  onDeleted: (sceneId: string) => void;
}) {
  const [text, setText] = useState(scene.text);
  const [duration, setDuration] = useState(scene.duration);
  const [emotion, setEmotion] = useState(scene.emotion);
  const [speakingStyle, setSpeakingStyle] = useState(scene.speakingStyle);
  const [gesture, setGesture] = useState(scene.gesture);
  const [pose, setPose] = useState(scene.pose);
  const [isSaving, setIsSaving] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (isSaved) {
      const timer = setTimeout(() => setIsSaved(false), 1500);
      return () => clearTimeout(timer);
    }
  }, [isSaved]);

  async function handleSave() {
    setIsSaving(true);
    const result = await updateScene(scene.id, {
      text,
      duration,
      emotion,
      speakingStyle,
      gesture,
      pose,
    });
    setIsSaving(false);

    if (result.success && result.data) {
      onUpdated(result.data);
      setIsSaved(true);
    }
  }

  async function handleDelete() {
    setIsDeleting(true);
    const result = await deleteScene(scene.id);
    setIsDeleting(false);

    if (result.success) {
      onDeleted(scene.id);
    }
  }

  return (
    <div className="flex h-full flex-col overflow-y-auto no-scrollbar p-4">
      <div className="mb-3 flex items-center justify-between">
        <h3 className="text-xs font-bold text-text-primary uppercase tracking-wider">
          Editing Scene {scene.order}
        </h3>
        <button
          type="button"
          onClick={handleDelete}
          disabled={isDeleting}
          className="text-[11px] font-semibold text-error hover:underline disabled:opacity-50"
        >
          {isDeleting ? "Deleting..." : "Delete Scene"}
        </button>
      </div>

      <div className="space-y-3">
        <div>
          <label className="mb-1 block text-[11px] font-medium text-text-secondary">
            Spoken Text
          </label>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            rows={2}
            className="w-full rounded-xl border border-white/[0.08] bg-surface-secondary px-3 py-2 text-xs text-text-primary placeholder-text-muted focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent no-scrollbar"
          />
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          <div>
            <label className="mb-1 block text-[10px] font-medium text-text-secondary">
              Duration (s)
            </label>
            <input
              type="number"
              value={duration}
              onChange={(e) => setDuration(Number(e.target.value))}
              min={5}
              max={60}
              className="w-full rounded-xl border border-white/[0.08] bg-surface-secondary px-2.5 py-1.5 text-xs text-text-primary focus:border-accent focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1 block text-[10px] font-medium text-text-secondary">
              Emotion
            </label>
            <select
              value={emotion}
              onChange={(e) => setEmotion(e.target.value)}
              className="w-full rounded-xl border border-white/[0.08] bg-surface-secondary px-2.5 py-1.5 text-xs text-text-primary focus:border-accent focus:outline-none"
            >
              {emotions.map((e) => (
                <option key={e} value={e} className="bg-surface text-text-primary">
                  {e}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1 block text-[10px] font-medium text-text-secondary">
              Style
            </label>
            <select
              value={speakingStyle}
              onChange={(e) => setSpeakingStyle(e.target.value)}
              className="w-full rounded-xl border border-white/[0.08] bg-surface-secondary px-2.5 py-1.5 text-xs text-text-primary focus:border-accent focus:outline-none"
            >
              {speakingStyles.map((s) => (
                <option key={s} value={s} className="bg-surface text-text-primary">
                  {s}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1 block text-[10px] font-medium text-text-secondary">
              Pose
            </label>
            <select
              value={pose}
              onChange={(e) => setPose(e.target.value)}
              className="w-full rounded-xl border border-white/[0.08] bg-surface-secondary px-2.5 py-1.5 text-xs text-text-primary focus:border-accent focus:outline-none"
            >
              {poses.map((p) => (
                <option key={p} value={p} className="bg-surface text-text-primary">
                  {p}
                </option>
              ))}
            </select>
          </div>
        </div>

        <motion.button
          type="button"
          onClick={handleSave}
          disabled={isSaving || isSaved}
          className="mt-1 w-full rounded-xl bg-accent py-2 text-xs font-semibold text-accent-foreground shadow transition-all hover:bg-accent-hover disabled:opacity-50 cursor-pointer"
          whileTap={shouldReduceMotion || isSaving || isSaved ? undefined : { scale: 0.98 }}
        >
          {isSaving ? "Saving changes..." : isSaved ? "✓ Saved" : "Save Changes"}
        </motion.button>
      </div>
    </div>
  );
}

function ScenesView({
  scenes,
  onScenesUpdated,
}: {
  scenes: Scene[];
  onScenesUpdated: (scenes: Scene[]) => void;
}) {
  const [selectedSceneId, setSelectedSceneId] = useState<string | null>(
    scenes[0]?.id || null,
  );

  const selectedScene = scenes.find((s) => s.id === selectedSceneId) || scenes[0];
  const totalDuration = scenes.reduce((acc, s) => acc + s.duration, 0);

  function handleSceneUpdated(updatedScene: Scene) {
    const updated = scenes.map((s) =>
      s.id === updatedScene.id ? updatedScene : s,
    );
    onScenesUpdated(updated);
  }

  function handleSceneDeleted(sceneId: string) {
    const updated = scenes.filter((s) => s.id !== sceneId);
    onScenesUpdated(updated);
    setSelectedSceneId(updated[0]?.id || null);
  }

  if (scenes.length === 0) {
    return (
      <div className="flex h-full items-center justify-center p-6 text-center">
        <p className="text-xs text-text-muted">
          No scenes yet. Generate a script in chat to produce scenes.
        </p>
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col sm:flex-row overflow-hidden">
      {/* Scenes List */}
      <div className="w-full sm:w-60 shrink-0 overflow-y-auto no-scrollbar border-b sm:border-b-0 sm:border-r border-border/80 p-2.5 max-h-40 sm:max-h-full">
        <div className="mb-2 flex items-center justify-between px-1">
          <span className="text-[11px] font-semibold text-text-secondary">
            {scenes.length} Scenes
          </span>
          <span className="rounded bg-accent/15 px-1.5 py-0.5 text-[10px] font-bold text-accent">
            {totalDuration.toFixed(0)}s Total
          </span>
        </div>
        <div className="space-y-1.5">
          {scenes.map((scene) => {
            const isSelected = scene.id === (selectedScene?.id ?? "");
            return (
              <button
                key={scene.id}
                type="button"
                onClick={() => setSelectedSceneId(scene.id)}
                className={`w-full rounded-xl border p-2 text-left transition-all ${
                  isSelected
                    ? "border-accent bg-accent/15 shadow-sm"
                    : "border-white/[0.06] bg-surface-secondary/50 hover:bg-surface-hover"
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className={`text-[11px] font-semibold ${isSelected ? "text-accent" : "text-text-primary"}`}>
                    Scene {scene.order}
                  </span>
                  <span className="text-[10px] text-text-muted">{scene.duration}s</span>
                </div>
                <p className="line-clamp-1 text-[11px] text-text-secondary">
                  {scene.text}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected Scene Detail */}
      <div className="flex-1 min-w-0 min-h-0 overflow-hidden">
        {selectedScene ? (
          <SceneDetailView
            key={selectedScene.id}
            scene={selectedScene}
            onUpdated={handleSceneUpdated}
            onDeleted={handleSceneDeleted}
          />
        ) : (
          <div className="flex h-full items-center justify-center p-6 text-center">
            <p className="text-xs text-text-muted">Select a scene to edit</p>
          </div>
        )}
      </div>
    </div>
  );
}

export function ScenePanel() {
  const { scriptContent, scenes, setScenes, isScenePanelExpanded, setIsScenePanelExpanded } = useCreateWorkspace();
  const [activeTab, setActiveTab] = useState<Tab>("scenes");

  const hasScript = scriptContent.length > 0;
  const hasScenes = scenes.length > 0;

  if (!hasScript && !hasScenes) {
    return null;
  }

  return (
    <div
      className={`flex flex-col border-t border-border/80 bg-surface/90 backdrop-blur-xl transition-all duration-200 ${
        isScenePanelExpanded ? "h-64 sm:h-72" : "h-11"
      }`}
    >
      {/* Header bar with tabs & collapse toggle */}
      <div className="flex items-center justify-between border-b border-border/80 px-4 h-11 shrink-0 bg-surface-secondary/60">
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => {
              setActiveTab("script");
              setIsScenePanelExpanded(true);
            }}
            className={`rounded-lg px-3 py-1 text-xs font-semibold transition-all ${
              activeTab === "script"
                ? "bg-accent/15 text-accent border border-accent/25"
                : "text-text-secondary hover:text-text-primary hover:bg-surface-hover"
            }`}
          >
            Script
          </button>
          <button
            type="button"
            onClick={() => {
              setActiveTab("scenes");
              setIsScenePanelExpanded(true);
            }}
            className={`flex items-center gap-1.5 rounded-lg px-3 py-1 text-xs font-semibold transition-all ${
              activeTab === "scenes"
                ? "bg-accent/15 text-accent border border-accent/25"
                : "text-text-secondary hover:text-text-primary hover:bg-surface-hover"
            }`}
          >
            <span>Scenes</span>
            {hasScenes && (
              <span className="rounded-full bg-accent px-1.5 py-0.2 text-[9px] text-accent-foreground font-bold">
                {scenes.length}
              </span>
            )}
          </button>
        </div>

        <button
          type="button"
          onClick={() => setIsScenePanelExpanded((prev) => !prev)}
          className="flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-medium text-text-muted hover:text-text-primary hover:bg-surface-hover transition-colors"
          aria-label={isScenePanelExpanded ? "Collapse panel" : "Expand panel"}
        >
          <span>{isScenePanelExpanded ? "Collapse" : "Expand"}</span>
          <span className="text-xs">{isScenePanelExpanded ? "▼" : "▲"}</span>
        </button>
      </div>

      {/* Panel Content */}
      {isScenePanelExpanded && (
        <div className="flex-1 min-h-0 overflow-hidden">
          {activeTab === "script" ? (
            <ScriptView content={scriptContent} />
          ) : (
            <ScenesView scenes={scenes} onScenesUpdated={setScenes} />
          )}
        </div>
      )}
    </div>
  );
}
