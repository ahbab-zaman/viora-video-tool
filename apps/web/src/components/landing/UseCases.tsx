type UseCase = {
  icon: string;
  title: string;
  description: string;
};

const useCases: UseCase[] = [
  {
    icon: "🚀",
    title: "Startup founders",
    description:
      "Create product demos and pitch videos without hiring a video team or setting up a recording studio.",
  },
  {
    icon: "📣",
    title: "Marketers",
    description:
      "Generate promotional videos, ad creatives, and campaign content at scale with consistent quality.",
  },
  {
    icon: "📚",
    title: "Educators",
    description:
      "Turn course outlines into presenter-led lesson videos without stepping in front of a camera.",
  },
  {
    icon: "💼",
    title: "Salespeople",
    description:
      "Record personalized outreach videos for prospects — no camera, no editing, just a photo and a message.",
  },
  {
    icon: "🎨",
    title: "Content creators",
    description:
      "Produce talking-head videos for social media, YouTube, or LinkedIn without the recording overhead.",
  },
  {
    icon: "🖥",
    title: "Developers",
    description:
      "Build product walkthroughs and demo videos from a script — no screen recording or editing required.",
  },
];

export function UseCases() {
  return (
    <section className="px-6 py-20">
      <div className="mx-auto max-w-5xl">
        <div className="mb-12 text-center">
          <h2 className="text-2xl font-semibold text-text-primary">
            Built for anyone who needs a presenter video
          </h2>
          <p className="mt-3 text-text-secondary">
            Whether you&apos;re pitching, teaching, or promoting — Viora handles the
            video so you can focus on the message
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {useCases.map((useCase) => (
            <div
              key={useCase.title}
              className="rounded-2xl border border-border bg-surface p-6"
            >
              <span className="text-2xl" aria-hidden="true">
                {useCase.icon}
              </span>
              <h3 className="mt-3 text-base font-semibold text-text-primary">
                {useCase.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                {useCase.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
