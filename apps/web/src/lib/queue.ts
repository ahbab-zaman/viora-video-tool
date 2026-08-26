import { Queue } from "bullmq";
import { redis } from "@/lib/redis";

const QUEUE_NAME = "generate-video";

const globalForQueue = globalThis as unknown as {
  generationQueue: Queue | undefined;
};

function createQueue(): Queue {
  const queue = new Queue(QUEUE_NAME, {
    connection: redis,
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

  queue.on("error", () => {
    // Suppress unhandled queue connection errors when Redis is temporarily offline in dev
  });

  return queue;
}

export const generationQueue =
  globalForQueue.generationQueue ?? createQueue();

if (process.env.NODE_ENV !== "production") {
  globalForQueue.generationQueue = generationQueue;
}

