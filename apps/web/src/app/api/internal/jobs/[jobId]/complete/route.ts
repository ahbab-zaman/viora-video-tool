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
    const { videoUrl, videoId } = body;

    const job = await prisma.generationJob.findUnique({
      where: { id: jobId },
    });

    if (!job) {
      return NextResponse.json(
        { success: false, error: "Job not found" },
        { status: 404 },
      );
    }

    await prisma.generationJob.update({
      where: { id: jobId },
      data: {
        status: "completed",
        completedAt: new Date(),
      },
    });

    if (videoId) {
      await prisma.video.update({
        where: { id: videoId },
        data: { status: "ready" },
      });
    }

    await publishJobProgress({
      jobId,
      status: "completed",
      videoUrl,
      videoId,
      timestamp: Date.now(),
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("[internal/jobs/complete]", error);
    return NextResponse.json(
      { success: false, error: "Internal server error" },
      { status: 500 },
    );
  }
}
