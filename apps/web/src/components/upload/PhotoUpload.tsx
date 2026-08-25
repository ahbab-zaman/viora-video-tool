"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";

type UploadState = "idle" | "validating" | "uploading" | "success" | "error";

type PhotoUploadProps = {
  onUploaded: (url: string) => void;
};

const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp"];
const MAX_SIZE_MB = 10;
const MIN_WIDTH = 400;
const MIN_HEIGHT = 400;

export function PhotoUpload({ onUploaded }: PhotoUploadProps) {
  const [state, setState] = useState<UploadState>("idle");
  const [preview, setPreview] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [dragActive, setDragActive] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (state === "success") {
      const timer = setTimeout(() => setState("idle"), 2000);
      return () => clearTimeout(timer);
    }
  }, [state]);

  const validateFile = useCallback(async (file: File): Promise<string | null> => {
    if (!ALLOWED_TYPES.includes(file.type)) {
      return "Please upload a JPEG, PNG, or WebP image";
    }

    if (file.size > MAX_SIZE_MB * 1024 * 1024) {
      return `File size must be less than ${MAX_SIZE_MB}MB`;
    }

    return new Promise((resolve) => {
      const img = new Image();
      img.onload = () => {
        if (img.width < MIN_WIDTH || img.height < MIN_HEIGHT) {
          resolve(`Image must be at least ${MIN_WIDTH}x${MIN_HEIGHT} pixels`);
        } else if (img.width < img.height) {
          resolve(null);
        } else {
          resolve("Image should be portrait orientation (taller than wide)");
        }
      };
      img.onerror = () => resolve("Invalid image file");
      img.src = URL.createObjectURL(file);
    });
  }, []);

  async function handleFile(file: File) {
    setState("validating");
    setError(null);

    const validationError = await validateFile(file);
    if (validationError) {
      setError(validationError);
      setState("error");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      setPreview(reader.result as string);
    };
    reader.readAsDataURL(file);

    setState("uploading");

    try {
      const formData = new FormData();
      formData.append("file", file);

      const response = await fetch("/api/upload/presenter", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (data.success) {
        setState("success");
        onUploaded(data.data.url);
      } else {
        setError(data.error || "Upload failed");
        setState("error");
      }
    } catch {
      setError("Upload failed. Please try again.");
      setState("error");
    }
  }

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
  }

  function handleDrop(e: React.DragEvent) {
    e.preventDefault();
    setDragActive(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  }

  function handleDragOver(e: React.DragEvent) {
    e.preventDefault();
    setDragActive(true);
  }

  function handleDragLeave(e: React.DragEvent) {
    e.preventDefault();
    setDragActive(false);
  }

  function handleClick() {
    inputRef.current?.click();
  }

  function handleRemove() {
    setPreview(null);
    setState("idle");
    setError(null);
    if (inputRef.current) {
      inputRef.current.value = "";
    }
  }

  return (
    <div className="space-y-4">
      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        onChange={handleChange}
        className="hidden"
        aria-label="Upload presenter photo"
      />

      {preview ? (
        <div className="relative">
          <div className="relative overflow-hidden rounded-2xl border border-border bg-surface">
            <img
              src={preview}
              alt="Presenter preview"
              className="mx-auto max-h-80 object-contain"
            />
            <AnimatePresence>
              {state === "uploading" && (
                <motion.div
                  className="absolute inset-0 flex items-center justify-center bg-background/60"
                  initial={shouldReduceMotion ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={shouldReduceMotion ? undefined : { opacity: 0 }}
                >
                  <div className="flex items-center gap-2 text-text-primary">
                    <div className="h-4 w-4 animate-spin rounded-full border-2 border-accent border-t-transparent" />
                    <span className="text-sm">Uploading...</span>
                  </div>
                </motion.div>
              )}
              {state === "success" && (
                <motion.div
                  className="absolute inset-0 flex items-center justify-center bg-background/60"
                  initial={shouldReduceMotion ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={shouldReduceMotion ? undefined : { opacity: 0 }}
                >
                  <motion.div
                    className="flex items-center gap-2 text-success"
                    initial={shouldReduceMotion ? false : { scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  >
                    <svg
                      className="h-5 w-5"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    <span className="text-sm font-medium">Uploaded</span>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          {state !== "uploading" && (
            <button
              type="button"
              onClick={handleRemove}
              className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-surface border border-border text-text-secondary hover:text-text-primary"
            >
              ×
            </button>
          )}
        </div>
      ) : (
        <div
          onClick={handleClick}
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          className={`flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed p-8 transition-colors ${
            dragActive
              ? "border-accent bg-accent/5"
              : "border-border hover:border-accent/30 hover:bg-surface"
          }`}
        >
          <span className="text-3xl text-text-muted" aria-hidden="true">
            📷
          </span>
          <p className="mt-3 text-sm font-medium text-text-primary">
            Upload a portrait photo
          </p>
          <p className="mt-1 text-xs text-text-secondary">
            JPEG, PNG, or WebP — up to {MAX_SIZE_MB}MB
          </p>
          <p className="mt-1 text-xs text-text-muted">
            Minimum {MIN_WIDTH}x{MIN_HEIGHT}px, portrait orientation
          </p>
        </div>
      )}

      {error && (
        <p className="text-sm text-error">{error}</p>
      )}
    </div>
  );
}
