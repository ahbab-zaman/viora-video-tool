"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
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

const emotions = [
  "neutral", "happy", "excited", "professional", "energetic",
  "calm", "serious", "friendly", "confident",
];

const speakingStyles = [
  "normal", "fast", "slow", "conversational", "formal",
  "enthusiastic", "storytelling",
];

const gestures = ["none", "subtle", "moderate", "expressive"];
const poses = ["center", "left", "right"];

function ScriptView({ content }: { content: string }) {
  if (!content) {
    return (
      <div className="flex h-full items-center justify-center">
        <p className="text-sm text-text-muted">
          No script yet. Chat with the AI assistant to generate one.
        </p>
      </div>
    );
  }

  return (
    <div className="h-full overflow-y-auto p-4">
      <p className="whitespace-pre-wrap text-sm leading-relaxed text-text-primary">
        {content}
      </p>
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
    <div className="flex h-full flex-col overflow-y-auto p-4">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-sm font-semibold text-text-primary">
          Scene {scene.order}
        </h3>
        <button
          type="button"
          onClick={handleDelete}
          disabled={isDeleting}
          className="text-xs text-error hover:underline disabled:opacity-50"
        >
          {isDeleting ? "Deleting..." : "Delete"}
        </button>
      </div>

      <div className="space-y-3">
        <div>
          <label className="mb-1 block text-xs font-medium text-text-secondary">
            Script text
          </label>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            rows={3}
            className="w-full rounded-lg border border-border bg-surface px-3 py-2 text-sm text-text-primary placeholder-text-muted focus:outline-none focus:ring-1 focus:ring-accent"
          />
        </div>

        <div>
          <label className="mb-1 block text-xs font-medium text-text-secondary">
            Duration (seconds)
          </label>
          <input
            type="number"
            value={duration}
            onChange={(e) => setDuration(Number(e.target.value))}
            min={5}
            max={60}
            className="w-full rounded-lg border border-border bg-surface px-3 py-2 text-sm text-text-primary focus:outline-none focus:ring-1 focus:ring-accent"
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="mb-1 block text-xs font-medium text-text-secondary">
              Emotion
            </label>
            <select
              value={emotion}
              onChange={(e) => setEmotion(e.target.value)}
              className="w-full rounded-lg border border-border bg-surface px-3 py-2 text-sm text-text-primary focus:outline-none focus:ring-1 focus:ring-accent"
            >
              {emotions.map((e) => (
                <option key={e} value={e}>
                  {e}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium text-text-secondary">
              Speaking style
            </label>
            <select
              value={speakingStyle}
              onChange={(e) => setSpeakingStyle(e.target.value)}
              className="w-full rounded-lg border border-border bg-surface px-3 py-2 text-sm text-text-primary focus:outline-none focus:ring-1 focus:ring-accent"
            >
              {speakingStyles.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium text-text-secondary">
              Gesture
            </label>
            <select
              value={gesture}
              onChange={(e) => setGesture(e.target.value)}
              className="w-full rounded-lg border border-border bg-surface px-3 py-2 text-sm text-text-primary focus:outline-none focus:ring-1 focus:ring-accent"
            >
              {gestures.map((g) => (
                <option key={g} value={g}>
                  {g}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium text-text-secondary">
              Pose
            </label>
            <select
              value={pose}
              onChange={(e) => setPose(e.target.value)}
              className="w-full rounded-lg border border-border bg-surface px-3 py-2 text-sm text-text-primary focus:outline-none focus:ring-1 focus:ring-accent"
            >
              {poses.map((p) => (
                <option key={p} value={p}>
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
          className="w-full rounded-md bg-accent px-4 py-2 text-sm font-medium text-accent-foreground transition-colors hover:bg-accent-hover disabled:opacity-50"
          whileTap={shouldReduceMotion || isSaving || isSaved ? undefined : { scale: 0.98 }}
        >
          <AnimatePresence mode="wait">
            {isSaving ? (
              <motion.span
                key="saving"
                initial={shouldReduceMotion ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={shouldReduceMotion ? undefined : { opacity: 0 }}
                className="flex items-center justify-center gap-2"
              >
                <div className="h-3 w-3 animate-spin rounded-full border-2 border-accent-foreground border-t-transparent" />
                Saving...
              </motion.span>
            ) : isSaved ? (
              <motion.span
                key="saved"
                initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={shouldReduceMotion ? undefined : { opacity: 0 }}
                className="flex items-center justify-center gap-2"
              >
                <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
                Saved
              </motion.span>
            ) : (
              <motion.span
                key="idle"
                initial={shouldReduceMotion ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                Save changes
              </motion.span>
            )}
          </AnimatePresence>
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

  const selectedScene = scenes.find((s) => s.id === selectedSceneId);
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
      <div className="flex h-full items-center justify-center">
        <p className="text-sm text-text-muted">
          No scenes yet. Generate a script to create scenes.
        </p>
      </div>
    );
  }

  return (
    <div className="flex h-full overflow-hidden">
      <div className="w-56 shrink-0 overflow-y-auto border-r border-border p-3">
        <div className="mb-3 flex items-center justify-between">
          <span className="text-xs font-medium text-text-secondary">
            {scenes.length} scene{scenes.length !== 1 ? "s" : ""}
          </span>
          <span className="text-xs text-text-muted">
            {totalDuration.toFixed(0)}s
          </span>
        </div>
        <div className="space-y-1.5">
          {scenes.map((scene) => (
            <button
              key={scene.id}
              type="button"
              onClick={() => setSelectedSceneId(scene.id)}
              className={`w-full rounded-lg border p-3 text-left transition-all ${
                scene.id === selectedSceneId
                  ? "border-accent bg-accent/5"
                  : "border-border bg-surface hover:border-accent/30 hover:bg-surface-hover"
              }`}
            >
              <div className="mb-1 flex items-center justify-between">
                <span className="text-xs font-medium text-text-secondary">
                  Scene {scene.order}
                </span>
                <span className="text-xs text-text-muted">
                  {scene.duration}s
                </span>
              </div>
              <p className="line-clamp-2 text-xs text-text-primary">
                {scene.text}
              </p>
              <div className="mt-1.5 flex flex-wrap gap-1">
                <span
                  className={`rounded-full px-1.5 py-0.5 text-[10px] font-medium ${
                    EMOTION_BADGES[scene.emotion] ||
                    "bg-border text-text-secondary"
                  }`}
                >
                  {scene.emotion}
                </span>
                <span className="rounded-full bg-surface-secondary px-1.5 py-0.5 text-[10px] font-medium text-text-secondary">
                  {scene.gesture}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-hidden">
        {selectedScene ? (
          <SceneDetailView
            key={selectedScene.id}
            scene={selectedScene}
            onUpdated={handleSceneUpdated}
            onDeleted={handleSceneDeleted}
          />
        ) : (
          <div className="flex h-full items-center justify-center">
            <p className="text-sm text-text-secondary">Select a scene to edit</p>
          </div>
        )}
      </div>
    </div>
  );
}

export function ScenePanel() {
  const { scriptContent, scenes, setScenes } = useCreateWorkspace();
  const [activeTab, setActiveTab] = useState<Tab>("scenes");

  const hasScript = scriptContent.length > 0;
  const hasScenes = scenes.length > 0;

  if (!hasScript && !hasScenes) {
    return null;
  }

  return (
    <div className="flex h-64 flex-col border-t border-border bg-surface-secondary">
      <div className="flex items-center border-b border-border px-4">
        <button
          type="button"
          onClick={() => setActiveTab("script")}
          className={`mr-1 border-b-2 px-3 py-2.5 text-xs font-medium transition-colors ${
            activeTab === "script"
              ? "border-accent text-accent"
              : "border-transparent text-text-secondary hover:text-text-primary"
          }`}
        >
          Script
        </button>
        <button
          type="button"
          onClick={() => setActiveTab("scenes")}
          className={`border-b-2 px-3 py-2.5 text-xs font-medium transition-colors ${
            activeTab === "scenes"
              ? "border-accent text-accent"
              : "border-transparent text-text-secondary hover:text-text-primary"
          }`}
        >
          Scenes
          {hasScenes && (
            <span className="ml-1.5 rounded-full bg-border px-1.5 py-0.5 text-[10px] text-text-muted">
              {scenes.length}
            </span>
          )}
        </button>
      </div>

      <div className="flex-1 overflow-hidden">
        {activeTab === "script" ? (
          <ScriptView content={scriptContent} />
        ) : (
          <ScenesView scenes={scenes} onScenesUpdated={setScenes} />
        )}
      </div>
    </div>
  );
}
