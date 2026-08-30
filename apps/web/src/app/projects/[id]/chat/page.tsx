import { AppShell } from "@/components/layout/AppShell";
import { getConversations, createConversation, getMessages } from "@/actions/conversations";
import { ChatWindow } from "@/components/chat/ChatWindow";
import Link from "next/link";

export default async function ChatPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id: projectId } = await params;

  const conversationsResult = await getConversations(projectId);
  const conversations = conversationsResult.success && conversationsResult.data
    ? conversationsResult.data
    : [];

  let activeConversation = conversations[0];

  if (!activeConversation) {
    const newConversationResult = await createConversation(projectId, "New script discussion");
    if (newConversationResult.success && newConversationResult.data) {
      activeConversation = {
        ...newConversationResult.data,
        messages: [],
      };
    }
  }

  const messagesResult = activeConversation
    ? await getMessages(activeConversation.id)
    : { success: false, data: [] };
  const messages = messagesResult.success && messagesResult.data
    ? messagesResult.data
    : [];

  return (
    <AppShell>
      <div className="flex h-[calc(100vh-4rem)] flex-col">
        <div className="flex items-center justify-between border-b border-border px-6 py-4">
          <div>
            <Link
              href={`/projects/${projectId}`}
              className="text-sm text-text-secondary hover:text-text-primary"
            >
              ← Back to project
            </Link>
            <h1 className="mt-1 text-lg font-semibold text-text-primary">
              AI Script Assistant
            </h1>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs text-text-muted">
              {conversations.length} conversation{conversations.length !== 1 ? "s" : ""}
            </span>
          </div>
        </div>

        {activeConversation ? (
          <ChatWindow
            conversationId={activeConversation.id}
            initialMessages={messages}
          />
        ) : (
          <div className="flex flex-1 items-center justify-center">
            <p className="text-text-secondary">Failed to load conversation</p>
          </div>
        )}
      </div>
    </AppShell>
  );
}
