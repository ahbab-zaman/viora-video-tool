type Reason = {
  icon: string;
  title: string;
  description: string;
};

const reasons: Reason[] = [
  {
    icon: "📷",
    title: "No camera required",
    description:
      "One photo is all you need. No recording, no lighting setup, no green screen — just upload and go.",
  },
  {
    icon: "✦",
    title: "AI writes your script",
    description:
      "Describe your message and the AI crafts a professional script. Edit it conversationally until it sounds right.",
  },
  {
    icon: "⚡",
    title: "Ready in minutes",
    description:
      "From prompt to finished video in minutes, not hours. No editing software, no rendering queues, no waiting.",
  },
  {
    icon: "🎯",
    title: "Professional quality",
    description:
      "Natural voice, smooth lip sync, and polished output that looks like it was produced by a video team.",
  },
  {
    icon: "🔄",
    title: "Reusable presenter",
    description:
      "Upload once, create unlimited videos. The same AI presenter works across product demos, ads, courses, and more.",
  },
  {
    icon: "💰",
    title: "No production costs",
    description:
      "Skip the cameras, microphones, studios, and editors. Get the same result without the overhead.",
  },
];

export function WhyThisProduct() {
  return (
    <section className="px-6 py-20">
      <div className="mx-auto max-w-5xl">
        <div className="mb-12 text-center">
          <h2 className="text-2xl font-semibold text-text-primary">
            Why Viora
          </h2>
          <p className="mt-3 text-text-secondary">
            The fastest way to create presenter videos — without the production
            overhead
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map((reason) => (
            <div
              key={reason.title}
              className="rounded-2xl border border-border bg-surface p-6"
            >
              <span className="text-2xl" aria-hidden="true">
                {reason.icon}
              </span>
              <h3 className="mt-3 text-base font-semibold text-text-primary">
                {reason.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                {reason.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
