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
    const { error: errorMessage } = body;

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
        status: "failed",
        errorMessage: errorMessage || "Unknown error",
        completedAt: new Date(),
      },
    });

    if (job.userId) {
      await prisma.usage.upsert({
        where: { userId: job.userId },
        update: { failedGenerations: { increment: 1 } },
        create: { userId: job.userId, failedGenerations: 1 },
      });
    }

    await prisma.generationLog.create({
      data: {
        jobId,
        userId: job.userId,
        step: job.status || "unknown",
        status: "failed",
        message: errorMessage || "Unknown error",
      },
    });

    await publishJobProgress({
      jobId,
      status: "failed",
      error: errorMessage,
      timestamp: Date.now(),
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("[internal/jobs/fail]", error);
    return NextResponse.json(
      { success: false, error: "Internal server error" },
      { status: 500 },
    );
  }
}
