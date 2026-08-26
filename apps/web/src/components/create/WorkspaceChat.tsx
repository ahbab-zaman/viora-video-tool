"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { MessageList } from "@/components/chat/MessageList";
import { useCreateWorkspace } from "@/components/create/CreateWorkspaceContext";
import { createWorkspaceConversation } from "@/actions/workspace";

type Message = {
  id: string;
  role: string;
  content: string;
  createdAt: Date;
};

type WorkspaceChatProps = {
  projectId: string | null;
  conversationId: string | null;
};

const WELCOME_MESSAGE: Message = {
  id: "welcome",
  role: "assistant",
  content:
    "Hi! I'm your AI video assistant. Tell me what kind of video you'd like to create, and I'll help you write the script and set everything up.",
  createdAt: new Date(),
};

export function WorkspaceChat({ projectId, conversationId }: WorkspaceChatProps) {
  const { setConversationId, setScriptContent } = useCreateWorkspace();
  const [messages, setMessages] = useState<Message[]>([WELCOME_MESSAGE]);
  const [content, setContent] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [isSent, setIsSent] = useState(false);
  const conversationIdRef = useRef(conversationId);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (isSent) {
      const timer = setTimeout(() => setIsSent(false), 1000);
      return () => clearTimeout(timer);
    }
  }, [isSent]);

  function handleMessageSent(message: Message) {
    setMessages((prev) => [...prev, message]);
  }

  function handleAssistantMessage(message: Message) {
    setMessages((prev) => [...prev, message]);
    // If the assistant message contains script content or substantial text, update workspace script
    if (message.content && message.content.length > 40) {
      setScriptContent(message.content);
    }
  }

  async function ensureConversation(): Promise<string | null> {
    if (conversationIdRef.current) {
      return conversationIdRef.current;
    }

    if (!projectId) return null;

    const result = await createWorkspaceConversation(projectId);
    if (result.success && result.data) {
      conversationIdRef.current = result.data.id;
      setConversationId(result.data.id);
      return result.data.id;
    }

    return null;
  }

  async function sendMessage(textToSend: string) {
    if (!textToSend.trim() || isSending) return;

    setIsSending(true);
    const userMessage = textToSend.trim();
    setContent("");

    try {
      const activeConversationId = await ensureConversation();
      if (!activeConversationId) {
        console.error("[WorkspaceChat] No conversation available");
        return;
      }

      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          conversationId: activeConversationId,
          message: userMessage,
        }),
      });

      const data = await response.json();

      if (data.success) {
        handleMessageSent({
          id: crypto.randomUUID(),
          role: "user",
          content: userMessage,
          createdAt: new Date(),
        });

        handleAssistantMessage(data.data);
        setIsSent(true);
      }
    } catch (error) {
      console.error("[WorkspaceChat]", error);
    } finally {
      setIsSending(false);
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    await sendMessage(content);
  }

  function handleSelectPrompt(promptText: string) {
    setContent(promptText);
    sendMessage(promptText);
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  }

  function handleChange(e: React.ChangeEvent<HTMLTextAreaElement>) {
    setContent(e.target.value);
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 120)}px`;
    }
  }

  return (
    <div className="flex h-full min-h-0 flex-col bg-surface/30">
      {/* Column Header */}
      <div className="flex items-center justify-between border-b border-border/80 px-4 py-3 shrink-0 bg-surface/50 backdrop-blur-md">
        <div className="flex items-center gap-2">
          <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-accent/15 text-accent text-xs font-bold">
            ✦
          </span>
          <div>
            <h2 className="text-xs font-semibold text-text-primary uppercase tracking-wider">AI Assistant</h2>
            <p className="text-[11px] text-text-muted">Chat to draft & refine your video</p>
          </div>
        </div>
        <span className="flex h-2 w-2 rounded-full bg-success shadow-[0_0_8px_#22c55e]" title="AI Ready" />
      </div>

      {/* Message List Area - with hidden scrollbar and full vertical scroll */}
      <div className="flex-1 min-h-0 overflow-y-auto no-scrollbar flex flex-col">
        <MessageList messages={messages} onSelectPrompt={handleSelectPrompt} />
      </div>

      {/* Chat Input Box */}
      <form onSubmit={handleSubmit} className="border-t border-border/80 p-3 bg-surface/60 backdrop-blur-md shrink-0">
        <div className="flex items-end gap-2 rounded-2xl border border-white/[0.08] bg-surface-secondary/90 p-2.5 shadow-inner focus-within:border-accent/50 focus-within:ring-1 focus-within:ring-accent/40 transition-all">
          <textarea
            ref={textareaRef}
            value={content}
            onChange={handleChange}
            onKeyDown={handleKeyDown}
            placeholder="Describe your video idea or ask to refine script..."
            rows={1}
            className="max-h-28 min-h-[36px] flex-1 resize-none bg-transparent px-1.5 py-1 text-xs text-text-primary placeholder-text-muted focus:outline-none no-scrollbar leading-relaxed"
            aria-label="Chat message"
          />
          <motion.button
            type="submit"
            disabled={!content.trim() || isSending || isSent}
            className="shrink-0 rounded-xl bg-accent px-3 py-2 text-xs font-semibold text-accent-foreground shadow-md transition-all hover:bg-accent-hover disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
            whileTap={shouldReduceMotion || !content.trim() || isSending || isSent ? undefined : { scale: 0.95 }}
          >
            <AnimatePresence mode="wait">
              {isSending ? (
                <motion.span
                  key="sending"
                  initial={shouldReduceMotion ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={shouldReduceMotion ? undefined : { opacity: 0 }}
                  className="flex items-center gap-1.5"
                >
                  <div className="h-3 w-3 animate-spin rounded-full border-2 border-accent-foreground border-t-transparent" />
                  <span>Thinking</span>
                </motion.span>
              ) : isSent ? (
                <motion.span
                  key="sent"
                  initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={shouldReduceMotion ? undefined : { opacity: 0 }}
                  className="flex items-center gap-1"
                >
                  <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Sent</span>
                </motion.span>
              ) : (
                <motion.span
                  key="idle"
                  initial={shouldReduceMotion ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex items-center gap-1"
                >
                  <span>Send</span>
                  <span className="text-[10px]">↵</span>
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>
        </div>
        <div className="mt-1.5 flex items-center justify-between px-1">
          <p className="text-[10px] text-text-muted">
            Press <kbd className="rounded bg-surface px-1 py-0.5 text-[9px] border border-border">Enter</kbd> to send
          </p>
          <span className="text-[10px] text-accent/80 font-medium">Powered by Groq</span>
        </div>
      </form>
    </div>
  );
}
