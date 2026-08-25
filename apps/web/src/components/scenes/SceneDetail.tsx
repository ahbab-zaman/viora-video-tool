"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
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

type SceneDetailProps = {
  scene: Scene;
  onUpdated: (scene: Scene) => void;
  onDeleted: (sceneId: string) => void;
};

const emotions = [
  "neutral",
  "happy",
  "excited",
  "professional",
  "energetic",
  "calm",
  "serious",
  "friendly",
  "confident",
];

const speakingStyles = [
  "normal",
  "fast",
  "slow",
  "conversational",
  "formal",
  "enthusiastic",
  "storytelling",
];

const gestures = ["none", "subtle", "moderate", "expressive"];
const poses = ["center", "left", "right"];

export function SceneDetail({ scene, onUpdated, onDeleted }: SceneDetailProps) {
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
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-base font-semibold text-text-primary">
          Scene {scene.order}
        </h3>
        <button
          type="button"
          onClick={handleDelete}
          disabled={isDeleting}
          className="text-xs text-error hover:underline disabled:opacity-50"
        >
          {isDeleting ? "Deleting..." : "Delete scene"}
        </button>
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium text-text-secondary">
          Script text
        </label>
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={4}
          className="w-full rounded-lg border border-border bg-surface px-3 py-2 text-sm text-text-primary placeholder-text-muted focus:outline-none focus:ring-1 focus:ring-accent"
        />
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium text-text-secondary">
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

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="mb-1 block text-sm font-medium text-text-secondary">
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
          <label className="mb-1 block text-sm font-medium text-text-secondary">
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
          <label className="mb-1 block text-sm font-medium text-text-secondary">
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
          <label className="mb-1 block text-sm font-medium text-text-secondary">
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
  );
}
