"use client";

import { CreateWorkspaceProvider } from "@/components/create/CreateWorkspaceContext";
import { WorkspaceChat } from "@/components/create/WorkspaceChat";
import { VideoCanvas } from "@/components/create/VideoCanvas";
import { SettingsPanel } from "@/components/create/SettingsPanel";
import { ScenePanel } from "@/components/create/ScenePanel";
import { GenerateButton } from "@/components/create/GenerateButton";

type CreateWorkspaceProps = {
  projectId: string | null;
  conversationId: string | null;
};

export function CreateWorkspace({
  projectId,
  conversationId,
}: CreateWorkspaceProps) {
  return (
    <CreateWorkspaceProvider
      initialProjectId={projectId}
      initialConversationId={conversationId}
    >
      <div className="flex h-[calc(100vh-4rem)] flex-col">
        <div className="flex items-center justify-between border-b border-border px-6 py-3">
          <h1 className="text-lg font-semibold text-text-primary">
            Create Video
          </h1>
          <GenerateButton />
        </div>

        <div className="flex flex-1 overflow-hidden">
          <div className="w-80 shrink-0 border-r border-border">
            <WorkspaceChat
              projectId={projectId}
              conversationId={conversationId}
            />
          </div>

          <div className="flex-1">
            <VideoCanvas />
          </div>

          <div className="w-72 shrink-0 border-l border-border">
            <SettingsPanel />
          </div>
        </div>

        <ScenePanel />
      </div>
    </CreateWorkspaceProvider>
  );
}
