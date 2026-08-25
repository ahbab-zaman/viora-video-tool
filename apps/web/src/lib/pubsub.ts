import Redis from "ioredis";

let pubClient: Redis | null = null;

function getPubClient(): Redis {
  if (!pubClient) {
    pubClient = new Redis(process.env.REDIS_URL || "redis://localhost:6379", {
      maxRetriesPerRequest: null,
      enableReadyCheck: false,
    });
  }
  return pubClient;
}

export type JobProgressEvent = {
  jobId: string;
  status: string;
  videoUrl?: string;
  videoId?: string;
  error?: string;
  timestamp: number;
};

export async function publishJobProgress(event: JobProgressEvent): Promise<void> {
  try {
    const client = getPubClient();
    const channel = `job-progress:${event.jobId}`;
    const payload = JSON.stringify(event);
    await client.publish(channel, payload);
  } catch (error) {
    console.error("[pubsub] Failed to publish job progress:", error);
  }
}

export function createSubClient(): Redis {
  return new Redis(process.env.REDIS_URL || "redis://localhost:6379", {
    maxRetriesPerRequest: null,
    enableReadyCheck: false,
  });
}
