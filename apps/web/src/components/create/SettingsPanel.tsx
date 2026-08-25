"use client";

import { useCreateWorkspace } from "@/components/create/CreateWorkspaceContext";
import { PhotoUpload } from "@/components/upload/PhotoUpload";

const VOICE_OPTIONS = [
  { id: "en_us_amy", name: "Amy", gender: "Female" },
  { id: "en_us_emily", name: "Emily", gender: "Female" },
  { id: "en_us_lily", name: "Lily", gender: "Female" },
  { id: "en_us_river", name: "River", gender: "Male" },
  { id: "en_us_james", name: "James", gender: "Male" },
];

const STYLE_OPTIONS = [
  { value: "normal", label: "Normal" },
  { value: "formal", label: "Formal" },
  { value: "casual", label: "Casual" },
  { value: "enthusiastic", label: "Enthusiastic" },
  { value: "storytelling", label: "Storytelling" },
];

export function SettingsPanel() {
  const {
    presenterPhotoUrl,
    setPresenterPhotoUrl,
    voiceId,
    setVoiceId,
    speakingStyle,
    setSpeakingStyle,
    videoDuration,
    setVideoDuration,
  } = useCreateWorkspace();

  return (
    <div className="flex h-full flex-col">
      <div className="border-b border-border px-4 py-3">
        <h2 className="text-sm font-semibold text-text-primary">Settings</h2>
      </div>

      <div className="flex-1 overflow-y-auto p-4">
        <div className="space-y-6">
          <div>
            <h3 className="mb-2 text-xs font-medium uppercase tracking-wider text-text-muted">
              Presenter Photo
            </h3>
            {presenterPhotoUrl ? (
              <div className="space-y-2">
                <div className="relative overflow-hidden rounded-xl border border-border bg-surface">
                  <img
                    src={presenterPhotoUrl}
                    alt="Presenter"
                    className="mx-auto max-h-40 w-full object-contain"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => setPresenterPhotoUrl(null)}
                  className="w-full rounded-md border border-border bg-transparent px-3 py-2 text-sm font-medium text-text-secondary transition-colors hover:bg-surface-hover hover:text-text-primary"
                >
                  Remove photo
                </button>
              </div>
            ) : (
              <PhotoUpload onUploaded={setPresenterPhotoUrl} />
            )}
          </div>

          <div>
            <h3 className="mb-2 text-xs font-medium uppercase tracking-wider text-text-muted">
              Voice
            </h3>
            <div className="space-y-1">
              {VOICE_OPTIONS.map((voice) => (
                <button
                  key={voice.id}
                  type="button"
                  onClick={() => setVoiceId(voice.id)}
                  className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-sm transition-colors ${
                    voiceId === voice.id
                      ? "border border-accent bg-accent/5 text-accent"
                      : "border border-transparent text-text-secondary hover:bg-surface-hover hover:text-text-primary"
                  }`}
                >
                  <span>{voice.name}</span>
                  <span className="text-xs text-text-muted">{voice.gender}</span>
                </button>
              ))}
            </div>
          </div>

          <div>
            <h3 className="mb-2 text-xs font-medium uppercase tracking-wider text-text-muted">
              Speaking Style
            </h3>
            <select
              value={speakingStyle}
              onChange={(e) => setSpeakingStyle(e.target.value)}
              className="w-full rounded-lg border border-border bg-surface px-3 py-2 text-sm text-text-primary focus:outline-none focus:ring-1 focus:ring-accent"
            >
              {STYLE_OPTIONS.map((style) => (
                <option key={style.value} value={style.value}>
                  {style.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <h3 className="mb-2 text-xs font-medium uppercase tracking-wider text-text-muted">
              Video Duration
            </h3>
            <div className="space-y-2">
              <input
                type="range"
                min={10}
                max={120}
                step={5}
                value={videoDuration}
                onChange={(e) => setVideoDuration(Number(e.target.value))}
                className="w-full accent-accent"
              />
              <div className="flex items-center justify-between text-xs text-text-muted">
                <span>10s</span>
                <span className="font-medium text-text-secondary">{videoDuration}s</span>
                <span>120s</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
