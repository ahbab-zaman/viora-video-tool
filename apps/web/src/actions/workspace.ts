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
