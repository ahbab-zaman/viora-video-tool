import { AppShell } from "@/components/layout/AppShell";
import { getVideos } from "@/actions/videos";
import { VideoGrid } from "@/components/videos/VideoGrid";

export default async function VideosPage() {
  const result = await getVideos({ sort: "newest" });
  const videos = result.success && result.data ? result.data : [];

  return (
    <AppShell>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-semibold text-text-primary">
            Video Library
          </h1>
          <p className="mt-1 text-text-secondary">
            {videos.length === 0
              ? "Your generated videos will appear here."
              : `${videos.length} video${videos.length !== 1 ? "s" : ""}`}
          </p>
        </div>

        <VideoGrid initialVideos={videos} />
      </div>
    </AppShell>
  );
}
