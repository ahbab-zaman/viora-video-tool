"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";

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
  const [isSent, setIsSent] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
    }
  }, [content]);

  useEffect(() => {
    if (isSent) {
      const timer = setTimeout(() => setIsSent(false), 1000);
      return () => clearTimeout(timer);
    }
  }, [isSent]);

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
        setIsSent(true);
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
        <motion.button
          type="submit"
          disabled={!content.trim() || isSending || isSent}
          className="shrink-0 rounded-md bg-accent px-4 py-2 text-sm font-medium text-accent-foreground transition-colors hover:bg-accent-hover disabled:opacity-50"
          whileTap={shouldReduceMotion || !content.trim() || isSending || isSent ? undefined : { scale: 0.95 }}
        >
          <AnimatePresence mode="wait">
            {isSending ? (
              <motion.span
                key="sending"
                initial={shouldReduceMotion ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={shouldReduceMotion ? undefined : { opacity: 0 }}
                className="flex items-center gap-2"
              >
                <div className="h-3 w-3 animate-spin rounded-full border-2 border-accent-foreground border-t-transparent" />
                Thinking...
              </motion.span>
            ) : isSent ? (
              <motion.span
                key="sent"
                initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={shouldReduceMotion ? undefined : { opacity: 0 }}
                className="flex items-center gap-1.5"
              >
                <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
                Sent
              </motion.span>
            ) : (
              <motion.span
                key="idle"
                initial={shouldReduceMotion ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                Send
              </motion.span>
            )}
          </AnimatePresence>
        </motion.button>
      </div>
      <p className="mt-2 text-xs text-text-muted">
        Press Enter to send, Shift+Enter for new line
      </p>
    </form>
  );
}
