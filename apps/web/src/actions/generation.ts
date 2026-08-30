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
  console.log("[startGeneration] Called with projectId:", input.projectId, "scriptId:", input.scriptId);

  try {
    console.log("[startGeneration] Getting current user...");
    const user = await getCurrentUser();
    if (!user) {
      console.log("[startGeneration] No user found, returning unauthorized");
      return { success: false, error: "Unauthorized" };
    }
    console.log("[startGeneration] User found:", user.id);

    console.log("[startGeneration] Looking up project...");
    const project = await prisma.project.findUnique({
      where: { id: input.projectId },
    });

    if (!project || project.userId !== user.id) {
      console.log("[startGeneration] Project not found or unauthorized");
      return { success: false, error: "Project not found" };
    }
    console.log("[startGeneration] Project found:", project.id);

    console.log("[startGeneration] Looking up script...");
    const script = await prisma.script.findUnique({
      where: { id: input.scriptId },
      include: { scenes: { orderBy: { order: "asc" } } },
    });

    if (!script || script.userId !== user.id) {
      console.log("[startGeneration] Script not found or unauthorized");
      return { success: false, error: "Script not found" };
    }
    console.log("[startGeneration] Script found with", script.scenes.length, "scenes");

    if (script.scenes.length === 0) {
      return { success: false, error: "Script has no scenes. Generate scenes before creating a video." };
    }

    console.log("[startGeneration] Checking for existing jobs...");
    const existingJob = await prisma.generationJob.findFirst({
      where: {
        projectId: input.projectId,
        status: { in: ["queued", "processing_script", "generating_voice", "generating_avatar", "rendering", "uploading"] },
      },
    });

    if (existingJob) {
      const isStale = Date.now() - new Date(existingJob.createdAt).getTime() > 5 * 60 * 1000;
      console.log("[startGeneration] Existing job found:", existingJob.id, "isStale:", isStale);
      if (isStale) {
        await prisma.generationJob.update({
          where: { id: existingJob.id },
          data: { status: "failed", errorMessage: "Previous job timed out or was abandoned" },
        });
        console.log("[startGeneration] Stale job cancelled, proceeding");
      } else {
        return { success: false, error: "A generation job is already in progress for this project." };
      }
    }

    console.log("[startGeneration] Creating generation job in DB...");
    const job = await prisma.generationJob.create({
      data: {
        projectId: input.projectId,
        scriptId: input.scriptId,
        userId: user.id,
        status: "queued",
      },
    });
    console.log("[startGeneration] DB job created:", job.id);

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

    console.log("[startGeneration] Adding job to BullMQ queue...");
    // Wrap queue.add in a timeout so a hung Redis connection never blocks this request forever
    const queuePromise = generationQueue.add("generate-video-v1", payload, {
      jobId: job.id,
    });

    const timeoutPromise = new Promise<never>((_, reject) =>
      setTimeout(() => reject(new Error("Queue add timed out after 10s")), 10_000)
    );

    try {
      await Promise.race([queuePromise, timeoutPromise]);
      console.log("[startGeneration] Job successfully added to queue:", job.id);
    } catch (queueError) {
      console.error("[startGeneration] Failed to enqueue job:", queueError);
      // Job is already in DB as 'queued' - the worker can still pick it up manually
      // but mark as failed to unblock the user
      await prisma.generationJob.update({
        where: { id: job.id },
        data: { status: "failed", errorMessage: "Failed to enqueue job — Redis connection issue" },
      });
      return { success: false, error: "Failed to queue the generation job. Please check your Redis connection." };
    }

    return { success: true, data: { jobId: job.id } };
  } catch (error) {
    console.error("[actions/generation/start] Unexpected error:", error);
    return { success: false, error: "Failed to start generation" };
  }
}
