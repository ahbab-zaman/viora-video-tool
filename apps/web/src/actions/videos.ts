"use server";

import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

type VideoFilters = {
  search?: string;
  projectId?: string;
  sort?: "newest" | "oldest" | "title";
};

export async function getVideos(filters: VideoFilters = {}) {
  try {
    const user = await getCurrentUser();
    if (!user) return { success: false, error: "Unauthorized" };

    const where: Record<string, unknown> = { userId: user.id };

    if (filters.search) {
      where.OR = [
        { title: { contains: filters.search, mode: "insensitive" } },
        { project: { name: { contains: filters.search, mode: "insensitive" } } },
      ];
    }

    if (filters.projectId) {
      where.projectId = filters.projectId;
    }

    const orderBy =
      filters.sort === "oldest"
        ? { createdAt: "asc" as const }
        : filters.sort === "title"
          ? { title: "asc" as const }
          : { createdAt: "desc" as const };

    const videos = await prisma.video.findMany({
      where,
      orderBy,
      include: {
        project: { select: { name: true } },
      },
    });

    return { success: true, data: videos };
  } catch (error) {
    console.error("[actions/videos/list]", error);
    return { success: false, error: "Failed to load videos" };
  }
}

export async function deleteVideo(videoId: string) {
  try {
    const user = await getCurrentUser();
    if (!user) return { success: false, error: "Unauthorized" };

    const video = await prisma.video.findUnique({
      where: { id: videoId },
    });

    if (!video || video.userId !== user.id) {
      return { success: false, error: "Not found" };
    }

    await prisma.video.delete({ where: { id: videoId } });

    return { success: true };
  } catch (error) {
    console.error("[actions/videos/delete]", error);
    return { success: false, error: "Failed to delete video" };
  }
}

export async function duplicateVideo(videoId: string) {
  try {
    const user = await getCurrentUser();
    if (!user) return { success: false, error: "Unauthorized" };

    const video = await prisma.video.findUnique({
      where: { id: videoId },
    });

    if (!video || video.userId !== user.id) {
      return { success: false, error: "Not found" };
    }

    const duplicated = await prisma.video.create({
      data: {
        title: `${video.title} (copy)`,
        cloudinaryUrl: video.cloudinaryUrl,
        cloudinaryPublicId: video.cloudinaryPublicId,
        thumbnailUrl: video.thumbnailUrl,
        duration: video.duration,
        status: video.status,
        projectId: video.projectId,
        userId: user.id,
      },
      include: { project: { select: { name: true } } },
    });

    return { success: true, data: duplicated };
  } catch (error) {
    console.error("[actions/videos/duplicate]", error);
    return { success: false, error: "Failed to duplicate video" };
  }
}
