import { Queue } from "bullmq";
import { redis } from "@/lib/redis";

const QUEUE_NAME = "generate-video";

export const generationQueue = new Queue(QUEUE_NAME, {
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
