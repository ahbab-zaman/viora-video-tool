import { type HTMLAttributes } from "react";

type SkeletonProps = HTMLAttributes<HTMLDivElement> & {
  className?: string;
  variant?: "shimmer" | "pulse";
};

export function Skeleton({
  className = "",
  variant = "shimmer",
  ...props
}: SkeletonProps) {
  return (
    <div
      className={`relative overflow-hidden rounded-xl border border-white/[0.05] bg-surface-secondary/90 ${
        variant === "shimmer" ? "animate-shimmer" : "animate-pulse"
      } ${className}`}
      aria-hidden="true"
      {...props}
    />
  );
}

export function SkeletonText({
  lines = 2,
  className = "",
}: {
  lines?: number;
  className?: string;
}) {
  return (
    <div className={`space-y-2.5 ${className}`}>
      {Array.from({ length: lines }).map((_, i) => (
        <Skeleton
          key={i}
          className={`h-3.5 ${
            i === lines - 1 && lines > 1 ? "w-3/5" : "w-full"
          } rounded-md`}
        />
      ))}
    </div>
  );
}

export function SkeletonAvatar({
  size = "md",
  className = "",
}: {
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
}) {
  const sizeClasses = {
    sm: "h-8 w-8",
    md: "h-10 w-10",
    lg: "h-14 w-14",
    xl: "h-20 w-20",
  }[size];

  return (
    <Skeleton className={`shrink-0 rounded-full ${sizeClasses} ${className}`} />
  );
}

export function SkeletonCard({
  hasImage = true,
  className = "",
}: {
  hasImage?: boolean;
  className?: string;
}) {
  return (
    <div
      className={`relative overflow-hidden rounded-2xl border border-white/[0.06] bg-surface/60 p-5 backdrop-blur-md ${className}`}
    >
      {hasImage && (
        <Skeleton className="mb-4 aspect-video w-full rounded-xl" />
      )}
      <Skeleton className="h-5 w-2/3 rounded-lg" />
      <div className="mt-3 flex items-center gap-3">
        <Skeleton className="h-3 w-16 rounded-md" />
        <Skeleton className="h-3 w-20 rounded-md" />
      </div>
    </div>
  );
}

export function SkeletonButton({
  className = "",
}: {
  className?: string;
}) {
  return <Skeleton className={`h-10 w-28 rounded-lg ${className}`} />;
}

