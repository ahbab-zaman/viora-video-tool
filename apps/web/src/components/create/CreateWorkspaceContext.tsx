"use client";

import { createContext, useContext, useState, useCallback, type ReactNode } from "react";

type Scene = {
  id: string;
  order: number;
  text: string;
  duration: number;
  emotion: string;
  speakingStyle: string;
  gesture: string;
  pose: string;
};

type WorkspaceState = {
  projectId: string | null;
  conversationId: string | null;
  scriptId: string | null;
  scriptContent: string;
  scenes: Scene[];
  presenterPhotoUrl: string | null;
  voiceId: string | null;
  speakingStyle: string;
  videoDuration: number;
  activeMobileTab: "chat" | "canvas" | "settings" | "scenes";
  isScenePanelExpanded: boolean;
};

type WorkspaceContextValue = WorkspaceState & {
  setProjectId: (id: string) => void;
  setConversationId: (id: string) => void;
  setScriptId: (id: string | null) => void;
  setScriptContent: (content: string) => void;
  setScenes: (scenes: Scene[]) => void;
  setPresenterPhotoUrl: (url: string | null) => void;
  setVoiceId: (id: string | null) => void;
  setSpeakingStyle: (style: string) => void;
  setVideoDuration: (duration: number) => void;
  setActiveMobileTab: (tab: "chat" | "canvas" | "settings" | "scenes") => void;
  setIsScenePanelExpanded: (expanded: boolean | ((prev: boolean) => boolean)) => void;
};

const CreateWorkspaceContext = createContext<WorkspaceContextValue | null>(null);

export function useCreateWorkspace() {
  const ctx = useContext(CreateWorkspaceContext);
  if (!ctx) {
    throw new Error("useCreateWorkspace must be used within CreateWorkspaceProvider");
  }
  return ctx;
}

type ProviderProps = {
  children: ReactNode;
  initialProjectId?: string | null;
  initialConversationId?: string | null;
};

export function CreateWorkspaceProvider({
  children,
  initialProjectId = null,
  initialConversationId = null,
}: ProviderProps) {
  const [projectId, setProjectId] = useState<string | null>(initialProjectId);
  const [conversationId, setConversationId] = useState<string | null>(initialConversationId);
  const [scriptId, setScriptId] = useState<string | null>(null);
  const [scriptContent, setScriptContent] = useState("");
  const [scenes, setScenes] = useState<Scene[]>([]);
  const [presenterPhotoUrl, setPresenterPhotoUrl] = useState<string | null>(null);
  const [voiceId, setVoiceId] = useState<string | null>(null);
  const [speakingStyle, setSpeakingStyle] = useState("normal");
  const [videoDuration, setVideoDuration] = useState(30);
  const [activeMobileTab, setActiveMobileTab] = useState<"chat" | "canvas" | "settings" | "scenes">("chat");
  const [isScenePanelExpanded, setIsScenePanelExpanded] = useState(true);

  const handleSetProjectId = useCallback((id: string) => {
    setProjectId(id);
  }, []);

  const handleSetConversationId = useCallback((id: string) => {
    setConversationId(id);
  }, []);

  return (
    <CreateWorkspaceContext.Provider
      value={{
        projectId,
        conversationId,
        scriptId,
        scriptContent,
        scenes,
        presenterPhotoUrl,
        voiceId,
        speakingStyle,
        videoDuration,
        activeMobileTab,
        isScenePanelExpanded,
        setProjectId: handleSetProjectId,
        setConversationId: handleSetConversationId,
        setScriptId,
        setScriptContent,
        setScenes,
        setPresenterPhotoUrl,
        setVoiceId,
        setSpeakingStyle,
        setVideoDuration,
        setActiveMobileTab,
        setIsScenePanelExpanded,
      }}
    >
      {children}
    </CreateWorkspaceContext.Provider>
  );
}
