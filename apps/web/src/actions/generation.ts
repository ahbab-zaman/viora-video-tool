"use server";

import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { generationQueue } from "@/lib/queue";
import type { GenerationJobPayload } from "@viora/shared-types";

type StartGenerationInput = {
  projectId: string;
  scriptId: string;
  presenterPhotoUrl: string;
  voiceId: string;
  speakingStyle: string;
  videoDuration: number;
};

export async function startGeneration(input: StartGenerationInput) {
  try {
    const user = await getCurrentUser();
    if (!user) return { success: false, error: "Unauthorized" };

    const project = await prisma.project.findUnique({
      where: { id: input.projectId },
    });

    if (!project || project.userId !== user.id) {
      return { success: false, error: "Project not found" };
    }

    const script = await prisma.script.findUnique({
      where: { id: input.scriptId },
      include: { scenes: { orderBy: { order: "asc" } } },
    });

    if (!script || script.userId !== user.id) {
      return { success: false, error: "Script not found" };
    }

    if (script.scenes.length === 0) {
      return { success: false, error: "Script has no scenes. Generate scenes before creating a video." };
    }

    const existingJob = await prisma.generationJob.findFirst({
      where: {
        projectId: input.projectId,
        status: { in: ["queued", "processing_script", "generating_voice", "generating_avatar", "rendering", "uploading"] },
      },
    });

    if (existingJob) {
      return { success: false, error: "A generation job is already in progress for this project." };
    }

    const job = await prisma.generationJob.create({
      data: {
        projectId: input.projectId,
        scriptId: input.scriptId,
        userId: user.id,
        status: "queued",
      },
    });

    const payload: GenerationJobPayload = {
      jobId: job.id,
      projectId: input.projectId,
      scriptId: input.scriptId,
      userId: user.id,
      presenterPhotoUrl: input.presenterPhotoUrl,
      voiceId: input.voiceId,
      speakingStyle: input.speakingStyle,
      videoDuration: input.videoDuration,
    };

    await generationQueue.add("generate-video-v1", payload, {
      jobId: job.id,
    });

    await prisma.usage.upsert({
      where: { userId: user.id },
      update: { videosGenerated: { increment: 1 } },
      create: { userId: user.id, videosGenerated: 1 },
    });

    return { success: true, data: { jobId: job.id } };
  } catch (error) {
    console.error("[actions/generation/start]", error);
    return { success: false, error: "Failed to start generation" };
  }
}
