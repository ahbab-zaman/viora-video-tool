import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { publishJobProgress } from "@/lib/pubsub";

export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ jobId: string }> },
) {
  try {
    const secret = req.headers.get("x-worker-secret");
    if (secret !== process.env.WORKER_CALLBACK_SECRET) {
      return NextResponse.json(
        { success: false, error: "Unauthorized" },
        { status: 401 },
      );
    }

    const { jobId } = await params;
    const body = await req.json();
    const { videoUrl, videoId: cloudinaryPublicId } = body;

    const job = await prisma.generationJob.findUnique({
      where: { id: jobId },
    });

    if (!job) {
      return NextResponse.json(
        { success: false, error: "Job not found" },
        { status: 404 },
      );
    }

    // Create the Video record — the worker sends the Cloudinary public_id, not a DB row id.
    const video = await prisma.video.create({
      data: {
        title: `Generated Video`,
        cloudinaryUrl: videoUrl,
        cloudinaryPublicId: cloudinaryPublicId ?? "",
        status: "ready",
        projectId: job.projectId,
        userId: job.userId,
        generationJobId: jobId,
      },
    });

    // Mark the job completed and link it to the video via the videoId FK.
    await prisma.generationJob.update({
      where: { id: jobId },
      data: {
        status: "completed",
        completedAt: new Date(),
        videoId: video.id,
      },
    });

    // Increment usage on completion (not at dispatch time).
    await prisma.usage.upsert({
      where: { userId: job.userId },
      update: { videosGenerated: { increment: 1 } },
      create: { userId: job.userId, videosGenerated: 1 },
    });

    await publishJobProgress({
      jobId,
      status: "completed",
      videoUrl,
      videoId: video.id,
      timestamp: Date.now(),
    });

    return NextResponse.json({ success: true, data: { videoId: video.id } });
  } catch (error) {
    console.error("[internal/jobs/complete]", error);
    return NextResponse.json(
      { success: false, error: "Internal server error" },
      { status: 500 },
    );
  }
}
