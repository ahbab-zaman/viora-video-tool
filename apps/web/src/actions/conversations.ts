"use server";

import { revalidatePath } from "next/cache";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function getConversations(projectId: string) {
  try {
    const user = await getCurrentUser();
    if (!user) return { success: false, error: "Unauthorized" };

    const conversations = await prisma.conversation.findMany({
      where: { projectId, userId: user.id },
      orderBy: { updatedAt: "desc" },
      include: {
        messages: {
          take: 1,
          orderBy: { createdAt: "desc" },
        },
      },
    });

    return { success: true, data: conversations };
  } catch (error) {
    console.error("[actions/conversations/list]", error);
    return { success: false, error: "Failed to load conversations" };
  }
}

export async function createConversation(projectId: string, title?: string) {
  try {
    const user = await getCurrentUser();
    if (!user) return { success: false, error: "Unauthorized" };

    const conversation = await prisma.conversation.create({
      data: {
        projectId,
        userId: user.id,
        title: title || "New conversation",
      },
    });

    revalidatePath(`/projects/${projectId}`);
    return { success: true, data: conversation };
  } catch (error) {
    console.error("[actions/conversations/create]", error);
    return { success: false, error: "Failed to create conversation" };
  }
}

export async function getMessages(conversationId: string) {
  try {
    const user = await getCurrentUser();
    if (!user) return { success: false, error: "Unauthorized" };

    const conversation = await prisma.conversation.findUnique({
      where: { id: conversationId },
    });

    if (!conversation || conversation.userId !== user.id) {
      return { success: false, error: "Not found" };
    }

    const messages = await prisma.message.findMany({
      where: { conversationId },
      orderBy: { createdAt: "asc" },
    });

    return { success: true, data: messages };
  } catch (error) {
    console.error("[actions/messages/list]", error);
    return { success: false, error: "Failed to load messages" };
  }
}

export async function sendMessage(conversationId: string, content: string) {
  try {
    const user = await getCurrentUser();
    if (!user) return { success: false, error: "Unauthorized" };

    const conversation = await prisma.conversation.findUnique({
      where: { id: conversationId },
    });

    if (!conversation || conversation.userId !== user.id) {
      return { success: false, error: "Not found" };
    }

    const message = await prisma.message.create({
      data: {
        conversationId,
        role: "user",
        content,
      },
    });

    revalidatePath(`/projects/${conversation.projectId}/chat`);
    return { success: true, data: message };
  } catch (error) {
    console.error("[actions/messages/send]", error);
    return { success: false, error: "Failed to send message" };
  }
}
