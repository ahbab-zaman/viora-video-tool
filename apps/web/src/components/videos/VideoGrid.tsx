"use client";

import { useState, useTransition } from "react";
import { motion, useReducedMotion } from "motion/react";
import { VideoCard } from "@/components/videos/VideoCard";
import { getVideos } from "@/actions/videos";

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

type VideoGridProps = {
  initialVideos: Video[];
};

export function VideoGrid({ initialVideos }: VideoGridProps) {
  const [videos, setVideos] = useState(initialVideos);
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState<"newest" | "oldest" | "title">("newest");
  const [isPending, startTransition] = useTransition();
  const shouldReduceMotion = useReducedMotion();

  function handleSearch(value: string) {
    setSearch(value);
    startTransition(async () => {
      const result = await getVideos({ search: value, sort });
      if (result.success && result.data) {
        setVideos(result.data);
      }
    });
  }

  function handleSort(value: "newest" | "oldest" | "title") {
    setSort(value);
    startTransition(async () => {
      const result = await getVideos({ search, sort: value });
      if (result.success && result.data) {
        setVideos(result.data);
      }
    });
  }

  function handleDeleted(id: string) {
    setVideos((prev) => prev.filter((v) => v.id !== id));
  }

  function handleDuplicated(video: Video) {
    setVideos((prev) => [video, ...prev]);
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1">
          <svg
            className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-text-muted"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
          <input
            type="text"
            value={search}
            onChange={(e) => handleSearch(e.target.value)}
            placeholder="Search videos..."
            className="w-full rounded-lg border border-border bg-surface py-2 pl-10 pr-4 text-sm text-text-primary placeholder-text-muted focus:outline-none focus:ring-1 focus:ring-accent"
            aria-label="Search videos"
          />
        </div>

        <select
          value={sort}
          onChange={(e) => handleSort(e.target.value as typeof sort)}
          className="rounded-lg border border-border bg-surface px-3 py-2 text-sm text-text-primary focus:outline-none focus:ring-1 focus:ring-accent"
          aria-label="Sort videos"
        >
          <option value="newest">Newest first</option>
          <option value="oldest">Oldest first</option>
          <option value="title">By title</option>
        </select>
      </div>

      {isPending && (
        <div className="flex justify-center py-4">
          <div className="h-5 w-5 animate-spin rounded-full border-2 border-accent border-t-transparent" />
        </div>
      )}

      {videos.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-border bg-surface py-16 text-center">
          <span className="text-3xl text-text-muted" aria-hidden="true">
            ▶
          </span>
          <p className="mt-4 text-sm text-text-secondary">
            {search ? "No videos match your search" : "No videos yet"}
          </p>
          <p className="mt-1 text-xs text-text-muted">
            {search
              ? "Try a different search term"
              : "Generate your first video to see it here"}
          </p>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {videos.map((video, index) => (
            <motion.div
              key={video.id}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
            >
              <VideoCard
                video={video}
                onDeleted={handleDeleted}
                onDuplicated={handleDuplicated}
              />
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
