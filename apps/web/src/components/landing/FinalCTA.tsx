import Link from "next/link";

export function FinalCTA() {
  return (
    <section className="bg-surface-secondary px-6 py-20">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-2xl font-semibold text-text-primary sm:text-3xl">
          Ready to create your first video?
        </h2>
        <p className="mt-4 text-text-secondary">
          Upload a photo, describe what you want to say, and let Viora generate
          a professional presenter video in minutes.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            href="/login?callbackUrl=/dashboard"
            className="rounded-md bg-accent px-6 py-3 text-sm font-medium text-accent-foreground transition-colors hover:bg-accent-hover"
          >
            Start creating for free
          </Link>
          <Link
            href="#how-it-works"
            className="rounded-md border border-border px-6 py-3 text-sm font-medium text-text-primary transition-colors hover:bg-surface-hover"
          >
            See how it works
          </Link>
        </div>
      </div>
    </section>
  );
}
