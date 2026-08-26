import { NextRequest, NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

const GROQ_API_URL = "https://api.groq.com/openai/v1/chat/completions";

export async function POST(req: NextRequest) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json(
        { success: false, error: "Unauthorized" },
        { status: 401 }
      );
    }

    const body = await req.json();
    const { conversationId, message } = body;

    if (!conversationId || !message) {
      return NextResponse.json(
        { success: false, error: "Missing conversationId or message" },
        { status: 400 }
      );
    }

    const conversation = await prisma.conversation.findUnique({
      where: { id: conversationId },
    });

    if (!conversation || conversation.userId !== user.id) {
      return NextResponse.json(
        { success: false, error: "Conversation not found" },
        { status: 404 }
      );
    }

    await prisma.message.create({
      data: {
        conversationId,
        role: "user",
        content: message,
      },
    });

    const history = await prisma.message.findMany({
      where: { conversationId },
      orderBy: { createdAt: "asc" },
      take: 20,
    });

    const systemPrompt = `You are an AI scriptwriting assistant for Viora, an AI video creation platform. You help users write and refine scripts for presenter-style talking-head videos.

Your capabilities:
- Generate scripts from user descriptions
- Rewrite scripts to be shorter, longer, more professional, more energetic, etc.
- Break scripts into scenes with tone and emotion guidance
- Suggest improvements for video scripts

When generating or editing scripts:
- Keep sentences concise and natural for spoken delivery
- Use conversational language appropriate for video
- Consider pacing and breath pauses
- Suggest appropriate emotions and speaking styles for each section

Always respond in a helpful, professional manner. If the user asks you to generate or edit a script, provide the updated script content.`;

    const messages = [
      { role: "system", content: systemPrompt },
      ...history.map((msg) => ({
        role: msg.role as "user" | "assistant",
        content: msg.content,
      })),
    ];

    const model = process.env.GROQ_MODEL || "openai/gpt-oss-120b";
    const groqResponse = await fetch(GROQ_API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
      },
      body: JSON.stringify({
        model,
        messages,
        temperature: 0.7,
        max_tokens: 2048,
      }),
    });

    if (!groqResponse.ok) {
      const errorText = await groqResponse.text().catch(() => "");
      console.error("[api/chat] Groq API error:", groqResponse.status, errorText);
      return NextResponse.json(
        { success: false, error: "AI service temporarily unavailable" },
        { status: 502 }
      );
    }

    const groqData = await groqResponse.json();
    const assistantMessage = groqData.choices[0]?.message?.content;

    if (!assistantMessage) {
      return NextResponse.json(
        { success: false, error: "No response from AI" },
        { status: 502 }
      );
    }

    const savedMessage = await prisma.message.create({
      data: {
        conversationId,
        role: "assistant",
        content: assistantMessage,
      },
    });

    await prisma.conversation.update({
      where: { id: conversationId },
      data: { updatedAt: new Date() },
    });

    await prisma.usage.upsert({
      where: { userId: user.id },
      update: { aiRequests: { increment: 1 } },
      create: { userId: user.id, aiRequests: 1 },
    });

    return NextResponse.json({
      success: true,
      data: {
        id: savedMessage.id,
        role: savedMessage.role,
        content: savedMessage.content,
        createdAt: savedMessage.createdAt,
      },
    });
  } catch (error) {
    console.error("[api/chat]", error);
    return NextResponse.json(
      { success: false, error: "Internal server error" },
      { status: 500 }
    );
  }
}
