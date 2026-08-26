"use server";

import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function getOrCreateDraftProject() {
  try {
    const user = await getCurrentUser();
    if (!user) return { success: false, error: "Unauthorized" };

    const existing = await prisma.project.findFirst({
      where: {
        userId: user.id,
        name: "Untitled Video",
        scripts: { none: {} },
      },
      orderBy: { createdAt: "desc" },
    });

    if (existing) {
      return { success: true, data: existing };
    }

    const project = await prisma.project.create({
      data: {
        name: "Untitled Video",
        userId: user.id,
      },
    });

    return { success: true, data: project };
  } catch (error) {
    console.error("[actions/workspace/getOrCreateDraftProject]", error);
    return { success: false, error: "Failed to initialize workspace" };
  }
}

export async function ensureScriptAndScenes(projectId: string, content: string) {
  try {
    const user = await getCurrentUser();
    if (!user) return { success: false, error: "Unauthorized" };

    let script = await prisma.script.findFirst({
      where: { projectId, userId: user.id },
      include: { scenes: { orderBy: { order: "asc" } } },
    });

    const scriptText = content?.trim() || "Welcome to my new video.";

    if (!script) {
      script = await prisma.script.create({
        data: {
          projectId,
          userId: user.id,
          content: scriptText,
        },
        include: { scenes: true },
      });
    } else if (content && script.content !== scriptText) {
      script = await prisma.script.update({
        where: { id: script.id },
        data: { content: scriptText },
        include: { scenes: true },
      });
    }

    if (script.scenes.length === 0) {
      const createdScene = await prisma.scene.create({
        data: {
          scriptId: script.id,
          order: 1,
          text: scriptText,
          duration: 15,
          emotion: "neutral",
          speakingStyle: "normal",
          gesture: "subtle",
          pose: "center",
        },
      });
      script.scenes = [createdScene];
    }

    return {
      success: true,
      data: {
        scriptId: script.id,
        content: script.content,
        scenes: script.scenes,
      },
    };
  } catch (error) {
    console.error("[actions/workspace/ensureScriptAndScenes]", error);
    return { success: false, error: "Failed to initialize script and scenes" };
  }
}

export async function createWorkspaceConversation(projectId: string) {
  try {
    const user = await getCurrentUser();
    if (!user) return { success: false, error: "Unauthorized" };

    const project = await prisma.project.findUnique({
      where: { id: projectId },
    });

    if (!project || project.userId !== user.id) {
      return { success: false, error: "Not found" };
    }

    const conversation = await prisma.conversation.create({
      data: {
        projectId,
        userId: user.id,
        title: "Video script discussion",
      },
    });

    return { success: true, data: conversation };
  } catch (error) {
    console.error("[actions/workspace/createConversation]", error);
    return { success: false, error: "Failed to create conversation" };
  }
}


