"use server";

import { revalidatePath } from "next/cache";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

type SceneInput = {
  text: string;
  duration: number;
  emotion?: string;
  speakingStyle?: string;
  gesture?: string;
  pose?: string;
};

export async function getScenes(scriptId: string) {
  try {
    const user = await getCurrentUser();
    if (!user) return { success: false, error: "Unauthorized" };

    const script = await prisma.script.findUnique({
      where: { id: scriptId },
    });

    if (!script || script.userId !== user.id) {
      return { success: false, error: "Not found" };
    }

    const scenes = await prisma.scene.findMany({
      where: { scriptId },
      orderBy: { order: "asc" },
    });

    return { success: true, data: scenes };
  } catch (error) {
    console.error("[actions/scenes/list]", error);
    return { success: false, error: "Failed to load scenes" };
  }
}

export async function createScenes(scriptId: string, scenes: SceneInput[]) {
  try {
    const user = await getCurrentUser();
    if (!user) return { success: false, error: "Unauthorized" };

    const script = await prisma.script.findUnique({
      where: { id: scriptId },
    });

    if (!script || script.userId !== user.id) {
      return { success: false, error: "Not found" };
    }

    await prisma.scene.deleteMany({ where: { scriptId } });

    const createdScenes = await Promise.all(
      scenes.map((scene, index) =>
        prisma.scene.create({
          data: {
            scriptId,
            order: index + 1,
            text: scene.text,
            duration: scene.duration,
            emotion: (scene.emotion as "neutral" | "happy" | "excited" | "professional" | "energetic" | "calm" | "serious" | "friendly" | "confident") || "neutral",
            speakingStyle: (scene.speakingStyle as "normal" | "fast" | "slow" | "conversational" | "formal" | "enthusiastic" | "storytelling") || "normal",
            gesture: (scene.gesture as "none" | "subtle" | "moderate" | "expressive") || "none",
            pose: (scene.pose as "center" | "left" | "right") || "center",
          },
        })
      )
    );

    revalidatePath(`/projects`);
    return { success: true, data: createdScenes };
  } catch (error) {
    console.error("[actions/scenes/create]", error);
    return { success: false, error: "Failed to create scenes" };
  }
}

export async function updateScene(sceneId: string, updates: Partial<SceneInput>) {
  try {
    const user = await getCurrentUser();
    if (!user) return { success: false, error: "Unauthorized" };

    const scene = await prisma.scene.findUnique({
      where: { id: sceneId },
      include: { script: true },
    });

    if (!scene || scene.script.userId !== user.id) {
      return { success: false, error: "Not found" };
    }

    const updatedScene = await prisma.scene.update({
      where: { id: sceneId },
      data: {
        ...(updates.text && { text: updates.text }),
        ...(updates.duration && { duration: updates.duration }),
        ...(updates.emotion && { emotion: updates.emotion as "neutral" | "happy" | "excited" | "professional" | "energetic" | "calm" | "serious" | "friendly" | "confident" }),
        ...(updates.speakingStyle && { speakingStyle: updates.speakingStyle as "normal" | "fast" | "slow" | "conversational" | "formal" | "enthusiastic" | "storytelling" }),
        ...(updates.gesture && { gesture: updates.gesture as "none" | "subtle" | "moderate" | "expressive" }),
        ...(updates.pose && { pose: updates.pose as "center" | "left" | "right" }),
      },
    });

    revalidatePath(`/projects`);
    return { success: true, data: updatedScene };
  } catch (error) {
    console.error("[actions/scenes/update]", error);
    return { success: false, error: "Failed to update scene" };
  }
}

export async function deleteScene(sceneId: string) {
  try {
    const user = await getCurrentUser();
    if (!user) return { success: false, error: "Unauthorized" };

    const scene = await prisma.scene.findUnique({
      where: { id: sceneId },
      include: { script: true },
    });

    if (!scene || scene.script.userId !== user.id) {
      return { success: false, error: "Not found" };
    }

    await prisma.scene.delete({ where: { id: sceneId } });

    const remainingScenes = await prisma.scene.findMany({
      where: { scriptId: scene.scriptId },
      orderBy: { order: "asc" },
    });

    for (let i = 0; i < remainingScenes.length; i++) {
      await prisma.scene.update({
        where: { id: remainingScenes[i].id },
        data: { order: i + 1 },
      });
    }

    revalidatePath(`/projects`);
    return { success: true };
  } catch (error) {
    console.error("[actions/scenes/delete]", error);
    return { success: false, error: "Failed to delete scene" };
  }
}
