"use client";

import { useState, useRef, useEffect } from "react";

type Message = {
  id: string;
  role: string;
  content: string;
  createdAt: Date;
};

type ChatInputProps = {
  conversationId: string;
  onMessageSent: (message: Message) => void;
  onAssistantMessage: (message: Message) => void;
};

export function ChatInput({
  conversationId,
  onMessageSent,
  onAssistantMessage,
}: ChatInputProps) {
  const [content, setContent] = useState("");
  const [isSending, setIsSending] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
    }
  }, [content]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!content.trim() || isSending) return;

    setIsSending(true);
    const userMessage = content.trim();
    setContent("");

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          conversationId,
          message: userMessage,
        }),
      });

      const data = await response.json();

      if (data.success) {
        onMessageSent({
          id: crypto.randomUUID(),
          role: "user",
          content: userMessage,
          createdAt: new Date(),
        });

        onAssistantMessage(data.data);
      }
    } catch (error) {
      console.error("[ChatInput]", error);
    } finally {
      setIsSending(false);
    }
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="border-t border-border p-4">
      <div className="flex items-end gap-3 rounded-xl border border-border bg-surface p-3">
        <span className="text-accent shrink-0 text-lg" aria-hidden="true">
          ✦
        </span>
        <textarea
          ref={textareaRef}
          value={content}
          onChange={(e) => setContent(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Describe your video idea or ask for script changes..."
          rows={1}
          className="max-h-32 min-h-[40px] flex-1 resize-none bg-transparent text-sm text-text-primary placeholder-text-muted focus:outline-none"
          aria-label="Chat message"
        />
        <button
          type="submit"
          disabled={!content.trim() || isSending}
          className="shrink-0 rounded-md bg-accent px-4 py-2 text-sm font-medium text-accent-foreground transition-colors hover:bg-accent-hover disabled:opacity-50"
        >
          {isSending ? "Thinking..." : "Send"}
        </button>
      </div>
      <p className="mt-2 text-xs text-text-muted">
        Press Enter to send, Shift+Enter for new line
      </p>
    </form>
  );
}
