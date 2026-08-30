import { Queue } from "bullmq";

const QUEUE_NAME = "generate-video";

const globalForQueue = globalThis as unknown as {
  generationQueue: Queue | undefined;
};

function createQueue(): Queue {
  // BullMQ needs its own dedicated connection.
  // CRITICAL: maxRetriesPerRequest must be null for BullMQ internally (it manages its own retry loop),
  // but the connection's command timeout ensures queue.add() never hangs the server action.
  const queue = new Queue(QUEUE_NAME, {
    connection: {
      // BullMQ will create its own ioredis instance from these options
      lazyConnect: false,
      maxRetriesPerRequest: null,
      enableReadyCheck: false,
      // Parse the REDIS_URL ourselves so BullMQ gets clean host/port/auth options
      ...(process.env.REDIS_URL?.startsWith("rediss://")
        ? (() => {
            const url = new URL(process.env.REDIS_URL!);
            return {
              host: url.hostname,
              port: parseInt(url.port || "6379"),
              username: url.username || undefined,
              password: url.password || undefined,
              tls: {},
            };
          })()
        : { path: process.env.REDIS_URL }),
      connectTimeout: 5000,
      commandTimeout: 8000,
    },
    defaultJobOptions: {
      attempts: 3,
      backoff: {
        type: "exponential",
        delay: 5000,
      },
      removeOnComplete: { age: 86400 },
      removeOnFail: { age: 604800 },
    },
  });

  queue.on("error", (err) => {
    console.error("[queue] BullMQ error:", err.message);
  });

  return queue;
}

export const generationQueue =
  globalForQueue.generationQueue ?? createQueue();

if (process.env.NODE_ENV !== "production") {
  globalForQueue.generationQueue = generationQueue;
}
