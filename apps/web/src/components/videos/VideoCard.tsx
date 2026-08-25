"use client";

import { useState } from "react";
import { deleteVideo, duplicateVideo } from "@/actions/videos";

type Video = {
  id: string;
  title: string;
  cloudinaryUrl: string;
  thumbnailUrl: string | null;
  duration: number | null;
  status: string;
  createdAt: Date;
  project: { name: string };
};

type VideoCardProps = {
  video: Video;
  onDeleted: (id: string) => void;
  onDuplicated: (video: Video) => void;
};

function formatDuration(seconds: number | null): string {
  if (!seconds) return "--:--";
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
}

function formatDate(date: Date): string {
  return new Date(date).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function VideoCard({ video, onDeleted, onDuplicated }: VideoCardProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isDuplicating, setIsDuplicating] = useState(false);

  async function handleDelete() {
    setIsDeleting(true);
    const result = await deleteVideo(video.id);
    if (result.success) {
      onDeleted(video.id);
    }
    setIsDeleting(false);
    setIsMenuOpen(false);
  }

  async function handleDuplicate() {
    setIsDuplicating(true);
    const result = await duplicateVideo(video.id);
    if (result.success && result.data) {
      onDuplicated(result.data);
    }
    setIsDuplicating(false);
    setIsMenuOpen(false);
  }

  return (
    <div className="group relative rounded-2xl border border-border bg-surface transition-all hover:border-accent/30 hover:bg-surface-hover">
      <a
        href={video.cloudinaryUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="block"
      >
        <div className="relative aspect-video overflow-hidden rounded-t-2xl bg-surface-secondary">
          {video.thumbnailUrl ? (
            <img
              src={video.thumbnailUrl}
              alt={video.title}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full items-center justify-center">
              <span className="text-3xl text-text-muted" aria-hidden="true">
                ▶
              </span>
            </div>
          )}
          <div className="absolute bottom-2 right-2 rounded bg-black/70 px-1.5 py-0.5 text-xs text-white">
            {formatDuration(video.duration)}
          </div>
        </div>
      </a>

      <div className="p-4">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0 flex-1">
            <h3 className="truncate text-sm font-medium text-text-primary">
              {video.title}
            </h3>
            <p className="mt-0.5 text-xs text-text-muted">
              {video.project.name} · {formatDate(video.createdAt)}
            </p>
          </div>

          <div className="relative">
            <button
              type="button"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="rounded p-1 text-text-muted transition-colors hover:bg-surface-secondary hover:text-text-primary"
              aria-label="Video actions"
            >
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v.01M12 12v.01M12 19v.01" />
              </svg>
            </button>

            {isMenuOpen && (
              <>
                <div
                  className="fixed inset-0 z-10"
                  onClick={() => setIsMenuOpen(false)}
                />
                <div className="absolute right-0 top-full z-20 mt-1 w-40 rounded-xl border border-border bg-surface py-1 shadow-lg">
                  <a
                    href={video.cloudinaryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-full items-center gap-2 px-3 py-2 text-sm text-text-primary hover:bg-surface-hover"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Watch
                  </a>
                  <a
                    href={video.cloudinaryUrl}
                    download
                    className="flex w-full items-center gap-2 px-3 py-2 text-sm text-text-primary hover:bg-surface-hover"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Download
                  </a>
                  <button
                    type="button"
                    onClick={handleDuplicate}
                    disabled={isDuplicating}
                    className="flex w-full items-center gap-2 px-3 py-2 text-sm text-text-primary hover:bg-surface-hover disabled:opacity-50"
                  >
                    {isDuplicating ? "Duplicating..." : "Duplicate"}
                  </button>
                  <button
                    type="button"
                    onClick={handleDelete}
                    disabled={isDeleting}
                    className="flex w-full items-center gap-2 px-3 py-2 text-sm text-error hover:bg-surface-hover disabled:opacity-50"
                  >
                    {isDeleting ? "Deleting..." : "Delete"}
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
