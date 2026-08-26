"use client";

import { useEffect, useRef } from "react";

type Message = {
  id: string;
  role: string;
  content: string;
  createdAt: Date;
};

type MessageListProps = {
  messages: Message[];
  onSelectPrompt?: (prompt: string) => void;
};

const SUGGESTIONS = [
  { icon: "🎯", title: "Product Pitch", prompt: "Write an engaging 30-second product pitch video introducing a modern AI productivity app." },
  { icon: "💡", title: "Explainer Video", prompt: "Create a 45-second educational script explaining how quantum computing works simply." },
  { icon: "🚀", title: "Founder Story", prompt: "Write a high-energy 30-second founder introduction video for our tech startup." },
  { icon: "📱", title: "Social Reel", prompt: "Write a viral 20-second TikTok/Reels hook about 3 productivity lifehacks." },
];

export function MessageList({ messages, onSelectPrompt }: MessageListProps) {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  if (messages.length === 0) {
    return (
      <div className="flex flex-1 flex-col items-center justify-center p-6 text-center h-full">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-accent/15 border border-accent/30 text-accent mb-3">
          <span className="text-2xl">✦</span>
        </div>
        <h2 className="text-base font-semibold text-text-primary">
          AI Script Assistant
        </h2>
        <p className="mt-1 max-w-xs text-xs text-text-secondary">
          Describe what you want to create, and AI will craft your script & scenes.
        </p>

        {onSelectPrompt && (
          <div className="mt-6 w-full max-w-sm grid grid-cols-1 gap-2">
            {SUGGESTIONS.map((s) => (
              <button
                key={s.title}
                type="button"
                onClick={() => onSelectPrompt(s.prompt)}
                className="flex items-center gap-2.5 rounded-xl border border-white/[0.06] bg-surface/70 p-2.5 text-left text-xs transition-all hover:border-accent/40 hover:bg-surface-hover hover:scale-[1.01]"
              >
                <span className="text-base">{s.icon}</span>
                <div className="truncate">
                  <span className="font-medium text-text-primary block truncate">{s.title}</span>
                  <span className="text-[11px] text-text-muted block truncate">{s.prompt}</span>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-y-auto no-scrollbar p-4 space-y-3.5">
      <div className="space-y-3.5">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
          >
            <div
              className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed shadow-sm ${
                message.role === "user"
                  ? "bg-accent text-accent-foreground rounded-br-sm font-normal"
                  : "bg-surface/90 border border-white/[0.08] text-text-primary rounded-bl-sm backdrop-blur-md"
              }`}
            >
              {message.role === "assistant" && (
                <div className="flex items-center gap-1.5 mb-1 text-[11px] font-semibold text-accent">
                  <span>✦</span>
                  <span>Viora Assistant</span>
                </div>
              )}
              <p className="whitespace-pre-wrap text-[13px]">{message.content}</p>
            </div>
          </div>
        ))}
        <div ref={bottomRef} />
      </div>
    </div>
  );
}
