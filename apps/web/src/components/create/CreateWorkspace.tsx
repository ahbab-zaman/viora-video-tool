"use client";

import { useState } from "react";
import { CreateWorkspaceProvider, useCreateWorkspace } from "@/components/create/CreateWorkspaceContext";
import { WorkspaceChat } from "@/components/create/WorkspaceChat";
import { VideoCanvas } from "@/components/create/VideoCanvas";
import { SettingsPanel } from "@/components/create/SettingsPanel";
import { ScenePanel } from "@/components/create/ScenePanel";
import { GenerateButton } from "@/components/create/GenerateButton";

type CreateWorkspaceProps = {
  projectId: string | null;
  conversationId: string | null;
};

function CreateWorkspaceInner({ projectId, conversationId }: CreateWorkspaceProps) {
  const {
    activeMobileTab,
    setActiveMobileTab,
    scenes,
    presenterPhotoUrl,
    isScenePanelExpanded,
    setIsScenePanelExpanded,
  } = useCreateWorkspace();

  const [showChatDesktop, setShowChatDesktop] = useState(true);
  const [showSettingsDesktop, setShowSettingsDesktop] = useState(true);

  return (
    <div className="flex h-[calc(100dvh-3.5rem)] lg:h-screen flex-col overflow-hidden bg-background">
      {/* Studio Top Control Bar */}
      <header className="flex h-13 sm:h-14 items-center justify-between border-b border-border/80 px-3 sm:px-6 shrink-0 bg-surface/70 backdrop-blur-xl z-20">
        {/* Left: Project title & status */}
        <div className="flex items-center gap-2 sm:gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-accent/15 border border-accent/30 text-accent">
            <span className="text-sm font-bold">✦</span>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xs sm:text-sm font-bold text-text-primary tracking-tight">
                Studio Editor
              </h1>
              <span className="hidden sm:inline-flex items-center rounded-full bg-accent/15 border border-accent/25 px-2 py-0.5 text-[10px] font-semibold text-accent">
                AI Powered
              </span>
            </div>
            <p className="hidden sm:block text-[10px] text-text-muted">
              {presenterPhotoUrl ? "Avatar Loaded" : "Draft Mode"}
            </p>
          </div>
        </div>

        {/* Center: Mobile / Tablet Tab Switcher (< xl) */}
        <div className="flex xl:hidden items-center gap-1 rounded-2xl bg-surface-secondary/90 p-1 border border-white/[0.08] shadow-inner">
          <button
            type="button"
            onClick={() => setActiveMobileTab("chat")}
            className={`flex items-center gap-1.5 rounded-xl px-2.5 sm:px-3 py-1.5 text-xs font-semibold transition-all ${
              activeMobileTab === "chat"
                ? "bg-accent text-accent-foreground shadow-sm"
                : "text-text-secondary hover:text-text-primary"
            }`}
          >
            <span>💬</span>
            <span className="hidden xs:inline">Chat</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveMobileTab("canvas")}
            className={`flex items-center gap-1.5 rounded-xl px-2.5 sm:px-3 py-1.5 text-xs font-semibold transition-all ${
              activeMobileTab === "canvas"
                ? "bg-accent text-accent-foreground shadow-sm"
                : "text-text-secondary hover:text-text-primary"
            }`}
          >
            <span>🎬</span>
            <span className="hidden xs:inline">Canvas</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveMobileTab("settings")}
            className={`flex items-center gap-1.5 rounded-xl px-2.5 sm:px-3 py-1.5 text-xs font-semibold transition-all ${
              activeMobileTab === "settings"
                ? "bg-accent text-accent-foreground shadow-sm"
                : "text-text-secondary hover:text-text-primary"
            }`}
          >
            <span>⚙️</span>
            <span className="hidden xs:inline">Settings</span>
            {presenterPhotoUrl && (
              <span className="h-1.5 w-1.5 rounded-full bg-success" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setActiveMobileTab("scenes")}
            className={`flex items-center gap-1.5 rounded-xl px-2.5 sm:px-3 py-1.5 text-xs font-semibold transition-all ${
              activeMobileTab === "scenes"
                ? "bg-accent text-accent-foreground shadow-sm"
                : "text-text-secondary hover:text-text-primary"
            }`}
          >
            <span>📜</span>
            <span className="hidden xs:inline">Scenes</span>
            {scenes.length > 0 && (
              <span className="rounded-full bg-accent-soft/30 px-1.5 py-0.2 text-[9px] font-bold">
                {scenes.length}
              </span>
            )}
          </button>
        </div>

        {/* Center Desktop Desktop Panel Toggles (>= xl) */}
        <div className="hidden xl:flex items-center gap-1.5 rounded-xl bg-surface-secondary/60 p-1 border border-white/[0.06]">
          <button
            type="button"
            onClick={() => setShowChatDesktop((prev) => !prev)}
            className={`flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-medium transition-all ${
              showChatDesktop
                ? "bg-surface text-text-primary border border-white/[0.08] shadow-sm"
                : "text-text-muted hover:text-text-primary"
            }`}
          >
            <span>💬</span>
            <span>Assistant</span>
          </button>

          <button
            type="button"
            onClick={() => setShowSettingsDesktop((prev) => !prev)}
            className={`flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-medium transition-all ${
              showSettingsDesktop
                ? "bg-surface text-text-primary border border-white/[0.08] shadow-sm"
                : "text-text-muted hover:text-text-primary"
            }`}
          >
            <span>⚙️</span>
            <span>Settings</span>
          </button>

          <button
            type="button"
            onClick={() => setIsScenePanelExpanded((prev) => !prev)}
            className={`flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-medium transition-all ${
              isScenePanelExpanded
                ? "bg-surface text-text-primary border border-white/[0.08] shadow-sm"
                : "text-text-muted hover:text-text-primary"
            }`}
          >
            <span>📜</span>
            <span>Scenes</span>
            {scenes.length > 0 && (
              <span className="rounded-full bg-accent/20 text-accent px-1.5 text-[9px] font-bold">
                {scenes.length}
              </span>
            )}
          </button>
        </div>

        {/* Right: Generate Action */}
        <div className="flex items-center gap-2">
          <GenerateButton />
        </div>
      </header>

      {/* Main Workspace Area */}
      {/* Mobile/Tablet (< xl): Single Tab View */}
      <div className="flex-1 min-h-0 flex xl:hidden overflow-hidden relative">
        {activeMobileTab === "chat" && (
          <div className="w-full h-full flex flex-col min-h-0">
            <WorkspaceChat projectId={projectId} conversationId={conversationId} />
          </div>
        )}

        {activeMobileTab === "canvas" && (
          <div className="w-full h-full flex flex-col min-h-0">
            <VideoCanvas />
          </div>
        )}

        {activeMobileTab === "settings" && (
          <div className="w-full h-full flex flex-col min-h-0">
            <SettingsPanel />
          </div>
        )}

        {activeMobileTab === "scenes" && (
          <div className="w-full h-full flex flex-col min-h-0 overflow-y-auto no-scrollbar">
            <ScenePanel />
          </div>
        )}
      </div>

      {/* Desktop (>= xl): 3-Column Studio View + Collapsible Bottom Panel */}
      <div className="hidden xl:flex flex-1 min-h-0 flex-col overflow-hidden">
        <div className="flex flex-1 min-h-0 overflow-hidden">
          {/* Left: Chat Column */}
          {showChatDesktop && (
            <div className="w-80 2xl:w-96 min-w-[320px] max-w-md shrink-0 border-r border-border/80 flex flex-col min-h-0 bg-surface/30">
              <WorkspaceChat projectId={projectId} conversationId={conversationId} />
            </div>
          )}

          {/* Center: Canvas Column */}
          <div className="flex-1 min-w-0 flex flex-col min-h-0 bg-background/50">
            <VideoCanvas />
          </div>

          {/* Right: Settings Column */}
          {showSettingsDesktop && (
            <div className="w-80 xl:w-84 2xl:w-96 min-w-[300px] shrink-0 border-l border-border/80 flex flex-col min-h-0 bg-surface/30">
              <SettingsPanel />
            </div>
          )}
        </div>

        {/* Bottom Scene Panel */}
        <ScenePanel />
      </div>
    </div>
  );
}

export function CreateWorkspace({
  projectId,
  conversationId,
}: CreateWorkspaceProps) {
  return (
    <CreateWorkspaceProvider
      initialProjectId={projectId}
      initialConversationId={conversationId}
    >
      <CreateWorkspaceInner
        projectId={projectId}
        conversationId={conversationId}
      />
    </CreateWorkspaceProvider>
  );
}
