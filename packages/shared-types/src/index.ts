export const GENERATION_JOB_STATUSES = [
  "queued",
  "processing_script",
  "generating_voice",
  "generating_avatar",
  "rendering",
  "uploading",
  "completed",
  "failed",
] as const;

export type GenerationJobStatus = (typeof GENERATION_JOB_STATUSES)[number];

export type GenerationJobPayload = {
  jobId: string;
  projectId: string;
  scriptId: string;
  userId: string;
  presenterPhotoUrl: string;
  voiceId: string;
  speakingStyle: string;
  videoDuration: number;
};

export type SceneData = {
  id: string;
  order: number;
  text: string;
  duration: number;
  emotion: string;
  speakingStyle: string;
  gesture: string;
  pose: string;
};