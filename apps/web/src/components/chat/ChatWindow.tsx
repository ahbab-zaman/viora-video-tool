"use client";

import { useState } from "react";
import { MessageList } from "@/components/chat/MessageList";
import { ChatInput } from "@/components/chat/ChatInput";

type Message = {
  id: string;
  role: string;
  content: string;
  createdAt: Date;
};

type ChatWindowProps = {
  conversationId: string;
  initialMessages: Message[];
};

export function ChatWindow({ conversationId, initialMessages }: ChatWindowProps) {
  const [messages, setMessages] = useState<Message[]>(initialMessages);

  function handleMessageSent(message: Message) {
    setMessages((prev) => [...prev, message]);
  }

  function handleAssistantMessage(message: Message) {
    setMessages((prev) => [...prev, message]);
  }

  return (
    <div className="flex h-full flex-col">
      <MessageList messages={messages} />
      <ChatInput
        conversationId={conversationId}
        onMessageSent={handleMessageSent}
        onAssistantMessage={handleAssistantMessage}
      />
    </div>
  );
}
