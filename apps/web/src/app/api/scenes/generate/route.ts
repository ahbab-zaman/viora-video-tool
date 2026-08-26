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
    const { scriptId } = body;

    if (!scriptId) {
      return NextResponse.json(
        { success: false, error: "Missing scriptId" },
        { status: 400 }
      );
    }

    const script = await prisma.script.findUnique({
      where: { id: scriptId },
    });

    if (!script || script.userId !== user.id) {
      return NextResponse.json(
        { success: false, error: "Script not found" },
        { status: 404 }
      );
    }

    const systemPrompt = `You are an AI script breakdown assistant for Viora, an AI video creation platform. You break scripts into scenes for presenter-style talking-head videos.

For each scene, provide:
1. text: The exact spoken text for this scene
2. duration: Estimated duration in seconds (10-30 seconds per scene, based on word count - average speaking rate is 150 words per minute)
3. emotion: One of: neutral, happy, excited, professional, energetic, calm, serious, friendly, confident
4. speakingStyle: One of: normal, fast, slow, conversational, formal, enthusiastic, storytelling
5. gesture: One of: none, subtle, moderate, expressive
6. pose: One of: center, left, right

Break the script into logical scenes based on:
- Topic changes
- Natural pauses
- Emphasis points
- Paragraph breaks

Return ONLY a valid JSON array of scene objects, no other text. Example:
[
  {
    "text": "Welcome to our product demo.",
    "duration": 8,
    "emotion": "friendly",
    "speakingStyle": "conversational",
    "gesture": "subtle",
    "pose": "center"
  }
]`;

    const userMessage = `Break this script into scenes:\n\n${script.content}`;

    const model = process.env.GROQ_MODEL || "openai/gpt-oss-120b";
    const groqResponse = await fetch(GROQ_API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
      },
      body: JSON.stringify({
        model,
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: userMessage },
        ],
        temperature: 0.3,
        max_tokens: 4096,
      }),
    });

    if (!groqResponse.ok) {
      const errorText = await groqResponse.text().catch(() => "");
      console.error("[api/scenes/generate] Groq API error:", groqResponse.status, errorText);
      return NextResponse.json(
        { success: false, error: "AI service temporarily unavailable" },
        { status: 502 }
      );
    }

    const groqData = await groqResponse.json();
    const content = groqData.choices[0]?.message?.content;

    if (!content) {
      return NextResponse.json(
        { success: false, error: "No response from AI" },
        { status: 502 }
      );
    }

    let scenes;
    try {
      const jsonMatch = content.match(/\[[\s\S]*\]/);
      if (!jsonMatch) {
        throw new Error("No JSON array found in response");
      }
      scenes = JSON.parse(jsonMatch[0]);
    } catch (parseError) {
      console.error("[api/scenes/generate] Parse error:", parseError);
      return NextResponse.json(
        { success: false, error: "Failed to parse AI response" },
        { status: 502 }
      );
    }

    await prisma.scene.deleteMany({ where: { scriptId } });

    const createdScenes = await Promise.all(
      scenes.map((scene: Record<string, unknown>, index: number) =>
        prisma.scene.create({
          data: {
            scriptId,
            order: index + 1,
            text: (scene.text as string) || "",
            duration: (scene.duration as number) || 15,
            emotion: (scene.emotion as "neutral" | "happy" | "excited" | "professional" | "energetic" | "calm" | "serious" | "friendly" | "confident") || "neutral",
            speakingStyle: (scene.speakingStyle as "normal" | "fast" | "slow" | "conversational" | "formal" | "enthusiastic" | "storytelling") || "normal",
            gesture: (scene.gesture as "none" | "subtle" | "moderate" | "expressive") || "none",
            pose: (scene.pose as "center" | "left" | "right") || "center",
          },
        })
      )
    );

    await prisma.usage.upsert({
      where: { userId: user.id },
      update: { aiRequests: { increment: 1 } },
      create: { userId: user.id, aiRequests: 1 },
    });

    return NextResponse.json({
      success: true,
      data: createdScenes,
    });
  } catch (error) {
    console.error("[api/scenes/generate]", error);
    return NextResponse.json(
      { success: false, error: "Internal server error" },
      { status: 500 }
    );
  }
}
