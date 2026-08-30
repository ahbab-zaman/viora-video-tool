import { NextRequest } from "next/server";
import { createSubClient } from "@/lib/pubsub";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ jobId: string }> },
) {
  const user = await getCurrentUser();
  if (!user) {
    return new Response(JSON.stringify({ error: "Unauthorized" }), {
      status: 401,
      headers: { "Content-Type": "application/json" },
    });
  }

  const { jobId } = await params;

  const job = await prisma.generationJob.findUnique({
    where: { id: jobId },
    select: { userId: true, status: true },
  });

  if (!job || job.userId !== user.id) {
    return new Response(JSON.stringify({ error: "Not found" }), {
      status: 404,
      headers: { "Content-Type": "application/json" },
    });
  }

  if (job.status === "completed" || job.status === "failed") {
    const encoder = new TextEncoder();
    const stream = new ReadableStream({
      start(controller) {
        const data = JSON.stringify({
          jobId,
          status: job.status,
          timestamp: Date.now(),
        });
        controller.enqueue(encoder.encode(`data: ${data}\n\n`));
        controller.close();
      },
    });

    return new Response(stream, {
      headers: {
        "Content-Type": "text/event-stream",
        "Cache-Control": "no-cache",
        Connection: "keep-alive",
      },
    });
  }

  const encoder = new TextEncoder();
  let subClient: ReturnType<typeof createSubClient> | null = null;
  let closed = false;

  const stream = new ReadableStream({
    start(controller) {
      const heartbeat = setInterval(() => {
        if (!closed) {
          try {
            controller.enqueue(encoder.encode(": heartbeat\n\n"));
          } catch {
            clearInterval(heartbeat);
          }
        }
      }, 15000);

      const initialData = JSON.stringify({
        jobId,
        status: job.status,
        timestamp: Date.now(),
      });
      controller.enqueue(encoder.encode(`data: ${initialData}\n\n`));

      subClient = createSubClient();
      const channel = `job-progress:${jobId}`;

      subClient.subscribe(channel, (err) => {
        if (err) {
          console.error("[SSE] Subscribe error:", err);
          clearInterval(heartbeat);
          controller.close();
          return;
        }
      });

      subClient.on("message", (_ch, message) => {
        if (closed) return;

        // Enqueue the raw SSE frame — if this fails the stream is broken, close it.
        try {
          controller.enqueue(encoder.encode(`data: ${message}\n\n`));
        } catch {
          console.error("[SSE] Failed to enqueue message, closing stream");
          closed = true;
          clearInterval(heartbeat);
          if (subClient) {
            subClient.unsubscribe(channel);
            subClient.quit();
            subClient = null;
          }
          return;
        }

        // Parse to check for terminal status — a bad JSON message is non-fatal.
        try {
          const event = JSON.parse(message.toString());
          if (event.status === "completed" || event.status === "failed") {
            clearInterval(heartbeat);
            setTimeout(() => {
              try {
                controller.close();
              } catch {
                // already closed
              }
            }, 100);
          }
        } catch {
          console.error(
            "[SSE] Could not parse message as JSON:",
            message.toString().slice(0, 200),
          );
          // Non-fatal: keep the stream alive, subscriber still active
        }
      });

      req.signal.addEventListener("abort", () => {
        closed = true;
        clearInterval(heartbeat);
        if (subClient) {
          subClient.unsubscribe(channel);
          subClient.quit();
          subClient = null;
        }
        try {
          controller.close();
        } catch {
          // already closed
        }
      });
    },

    cancel() {
      closed = true;
      if (subClient) {
        subClient.quit();
        subClient = null;
      }
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache",
      Connection: "keep-alive",
    },
  });
}
