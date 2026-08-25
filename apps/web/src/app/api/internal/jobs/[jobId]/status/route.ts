import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { publishJobProgress } from "@/lib/pubsub";
import type { GenerationJobStatus } from "@viora/shared-types";

const VALID_STATUSES: GenerationJobStatus[] = [
  "queued",
  "processing_script",
  "generating_voice",
  "generating_avatar",
  "rendering",
  "uploading",
  "completed",
  "failed",
];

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
    const { status } = body;

    if (!status || !VALID_STATUSES.includes(status)) {
      return NextResponse.json(
        { success: false, error: "Invalid status" },
        { status: 400 },
      );
    }

    const job = await prisma.generationJob.findUnique({
      where: { id: jobId },
    });

    if (!job) {
      return NextResponse.json(
        { success: false, error: "Job not found" },
        { status: 404 },
      );
    }

    const updateData: Record<string, unknown> = { status };

    if (status === "processing_script" && !job.startedAt) {
      updateData.startedAt = new Date();
    }

    await prisma.generationJob.update({
      where: { id: jobId },
      data: updateData,
    });

    await publishJobProgress({
      jobId,
      status,
      timestamp: Date.now(),
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("[internal/jobs/status]", error);
    return NextResponse.json(
      { success: false, error: "Internal server error" },
      { status: 500 },
    );
  }
}
