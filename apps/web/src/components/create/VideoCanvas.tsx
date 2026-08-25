"use client";

import { useCreateWorkspace } from "@/components/create/CreateWorkspaceContext";

export function VideoCanvas() {
  const { presenterPhotoUrl } = useCreateWorkspace();

  return (
    <div className="flex h-full flex-col">
      <div className="border-b border-border px-4 py-3">
        <h2 className="text-sm font-semibold text-text-primary">Preview</h2>
      </div>

      <div className="flex flex-1 items-center justify-center p-4">
        {presenterPhotoUrl ? (
          <div className="relative w-full max-w-sm">
            <div className="overflow-hidden rounded-2xl border border-border bg-surface">
              <img
                src={presenterPhotoUrl}
                alt="Presenter preview"
                className="mx-auto max-h-[400px] w-full object-contain"
              />
            </div>
            <div className="mt-3 text-center">
              <p className="text-xs text-text-muted">Presenter photo</p>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-border bg-surface">
              <span className="text-2xl text-text-muted" aria-hidden="true">
                📷
              </span>
            </div>
            <p className="mt-3 text-sm font-medium text-text-secondary">
              No presenter photo
            </p>
            <p className="mt-1 text-xs text-text-muted">
              Upload a photo in the settings panel
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
