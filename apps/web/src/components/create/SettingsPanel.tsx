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

  const DURATION_PRESETS = [15, 30, 60, 90];

  return (
    <div className="flex h-full min-h-0 flex-col bg-surface/30">
      <div className="flex items-center justify-between border-b border-border/80 px-4 py-3 shrink-0 bg-surface/50 backdrop-blur-md">
        <div className="flex items-center gap-2">
          <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-accent/15 text-accent text-xs">
            ⚙
          </span>
          <h2 className="text-xs font-semibold text-text-primary uppercase tracking-wider">Video Settings</h2>
        </div>
      </div>

      <div className="flex-1 min-h-0 overflow-y-auto no-scrollbar p-4 space-y-6">
        {/* Presenter Photo Upload */}
        <div>
          <div className="mb-2 flex items-center justify-between">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-text-secondary">
              Presenter Photo
            </h3>
            {presenterPhotoUrl && (
              <span className="rounded-full bg-success/15 px-2 py-0.5 text-[10px] font-semibold text-success">
                Active
              </span>
            )}
          </div>

          {presenterPhotoUrl ? (
            <div className="space-y-2">
              <div className="relative overflow-hidden rounded-2xl border border-white/[0.1] bg-surface shadow-md">
                <img
                  src={presenterPhotoUrl}
                  alt="Presenter avatar"
                  className="mx-auto max-h-48 w-full object-cover"
                />
              </div>
              <button
                type="button"
                onClick={() => setPresenterPhotoUrl(null)}
                className="w-full rounded-xl border border-white/[0.08] bg-surface-secondary/70 px-3 py-2 text-xs font-semibold text-error transition-all hover:bg-error/10 hover:border-error/30"
              >
                Remove / Change Photo
              </button>
            </div>
          ) : (
            <PhotoUpload onUploaded={setPresenterPhotoUrl} />
          )}
        </div>

        {/* AI Voice Selection */}
        <div>
          <h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-text-secondary">
            AI Voice
          </h3>
          <div className="grid grid-cols-1 gap-1.5">
            {VOICE_OPTIONS.map((voice) => {
              const isSelected = voiceId === voice.id || (!voiceId && voice.id === "en_us_amy");
              return (
                <button
                  key={voice.id}
                  type="button"
                  onClick={() => setVoiceId(voice.id)}
                  className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-xs transition-all ${
                    isSelected
                      ? "border border-accent bg-accent/15 text-accent-foreground font-semibold shadow-sm"
                      : "border border-white/[0.06] bg-surface-secondary/50 text-text-secondary hover:bg-surface-hover hover:text-text-primary"
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <span className="text-sm">{voice.gender === "Female" ? "👩" : "👨"}</span>
                    <span className="font-medium text-text-primary">{voice.name}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] text-text-muted">{voice.gender}</span>
                    {isSelected && (
                      <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Speaking Style */}
        <div>
          <h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-text-secondary">
            Speaking Style
          </h3>
          <select
            value={speakingStyle}
            onChange={(e) => setSpeakingStyle(e.target.value)}
            className="w-full rounded-xl border border-white/[0.08] bg-surface-secondary px-3.5 py-2.5 text-xs text-text-primary focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
          >
            {STYLE_OPTIONS.map((style) => (
              <option key={style.value} value={style.value} className="bg-surface text-text-primary">
                {style.label}
              </option>
            ))}
          </select>
        </div>

        {/* Video Duration */}
        <div>
          <div className="mb-2 flex items-center justify-between">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-text-secondary">
              Target Duration
            </h3>
            <span className="rounded-md bg-accent/15 border border-accent/25 px-2 py-0.5 text-xs font-bold text-accent">
              {videoDuration}s
            </span>
          </div>

          <input
            type="range"
            min={10}
            max={120}
            step={5}
            value={videoDuration}
            onChange={(e) => setVideoDuration(Number(e.target.value))}
            className="w-full accent-accent cursor-pointer"
          />

          <div className="mt-2 grid grid-cols-4 gap-1.5">
            {DURATION_PRESETS.map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => setVideoDuration(preset)}
                className={`rounded-lg py-1 text-center text-[11px] font-medium transition-all ${
                  videoDuration === preset
                    ? "bg-accent/20 border border-accent/40 text-accent font-semibold"
                    : "bg-surface-secondary border border-white/[0.05] text-text-muted hover:text-text-primary"
                }`}
              >
                {preset}s
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
