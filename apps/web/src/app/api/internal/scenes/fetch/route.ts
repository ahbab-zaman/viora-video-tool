import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: NextRequest) {
  try {
    const secret = req.headers.get("x-worker-secret");
    if (secret !== process.env.WORKER_CALLBACK_SECRET) {
      return NextResponse.json(
        { success: false, error: "Unauthorized" },
        { status: 401 },
      );
    }

    const body = await req.json();
    const { scriptId, jobId } = body;

    if (!scriptId || !jobId) {
      return NextResponse.json(
        { success: false, error: "Missing scriptId or jobId" },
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

    const scenes = await prisma.scene.findMany({
      where: { scriptId },
      orderBy: { order: "asc" },
    });

    const script = await prisma.script.findUnique({
      where: { id: scriptId },
      select: { content: true },
    });

    return NextResponse.json({
      success: true,
      data: {
        scriptContent: script?.content || "",
        scenes: scenes.map((s) => ({
          id: s.id,
          order: s.order,
          text: s.text,
          duration: s.duration,
          emotion: s.emotion,
          speakingStyle: s.speakingStyle,
          gesture: s.gesture,
          pose: s.pose,
        })),
      },
    });
  } catch (error) {
    console.error("[internal/scenes/fetch]", error);
    return NextResponse.json(
      { success: false, error: "Internal server error" },
      { status: 500 },
    );
  }
}
