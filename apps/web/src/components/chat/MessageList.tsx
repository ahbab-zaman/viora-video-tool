"use client";

type Message = {
  id: string;
  role: string;
  content: string;
  createdAt: Date;
};

type MessageListProps = {
  messages: Message[];
};

export function MessageList({ messages }: MessageListProps) {
  if (messages.length === 0) {
    return (
      <div className="flex flex-1 flex-col items-center justify-center text-center">
        <span className="text-3xl text-text-muted" aria-hidden="true">
          💬
        </span>
        <h2 className="mt-4 text-base font-semibold text-text-primary">
          Start a conversation
        </h2>
        <p className="mt-2 max-w-sm text-sm text-text-secondary">
          Describe what you want to create, and the AI will help you write and
          refine your script
        </p>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-y-auto p-4">
      <div className="mx-auto max-w-2xl space-y-4">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
          >
            <div
              className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm ${
                message.role === "user"
                  ? "bg-accent text-accent-foreground"
                  : "bg-surface border border-border text-text-primary"
              }`}
            >
              {message.role === "assistant" && (
                <span className="mr-2 text-accent" aria-hidden="true">
                  ✦
                </span>
              )}
              <p className="whitespace-pre-wrap">{message.content}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
