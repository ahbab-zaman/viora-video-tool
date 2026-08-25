import { AppShell } from "@/components/layout/AppShell";

const TEMPLATES = [
  {
    id: "product-demo",
    title: "Product Demo",
    description: "Showcase your product features with a professional walkthrough",
    category: "Marketing",
    prompt: "Create a 60-second product demo video highlighting the top 3 features of [product]. Use an energetic and confident tone.",
  },
  {
    id: "explainer",
    title: "Explainer Video",
    description: "Break down complex topics into easy-to-understand explanations",
    category: "Education",
    prompt: "Write a 45-second explainer script about [topic]. Use a conversational and friendly tone, with clear step-by-step explanations.",
  },
  {
    id: "social-ad",
    title: "Social Media Ad",
    description: "Short, punchy ads optimized for social media platforms",
    category: "Marketing",
    prompt: "Create a 15-second social media ad for [product/service]. Be energetic and end with a clear call to action.",
  },
  {
    id: "company-update",
    title: "Company Update",
    description: "Share news and updates with your team or audience",
    category: "Corporate",
    prompt: "Write a 30-second company update video about [news]. Use a professional and confident tone.",
  },
  {
    id: "tutorial-intro",
    title: "Tutorial Introduction",
    description: "Hook viewers and set expectations for your tutorial content",
    category: "Education",
    prompt: "Create a 20-second intro for a tutorial about [topic]. Be friendly and enthusiastic, previewing what viewers will learn.",
  },
  {
    id: "testimonial",
    title: "Testimonial Script",
    description: "Structure customer testimonials for maximum impact",
    category: "Marketing",
    prompt: "Write a 40-second testimonial script about [experience/product]. Use a genuine and warm tone.",
  },
];

const CATEGORY_COLORS: Record<string, string> = {
  Marketing: "bg-accent/10 text-accent",
  Education: "bg-success/10 text-success",
  Corporate: "bg-warning/10 text-warning",
};

export default function TemplatesPage() {
  return (
    <AppShell>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-semibold text-text-primary">Templates</h1>
          <p className="mt-1 text-text-secondary">
            Start with a pre-built prompt template for common video types.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {TEMPLATES.map((template) => (
            <div
              key={template.id}
              className="flex flex-col rounded-2xl border border-border bg-surface p-6 transition-all hover:border-accent/30 hover:bg-surface-hover"
            >
              <div className="mb-3 flex items-center justify-between">
                <span
                  className={`rounded-full px-2 py-0.5 text-xs font-medium ${
                    CATEGORY_COLORS[template.category] || "bg-border text-text-secondary"
                  }`}
                >
                  {template.category}
                </span>
              </div>
              <h3 className="text-base font-semibold text-text-primary">
                {template.title}
              </h3>
              <p className="mt-1 flex-1 text-sm text-text-secondary">
                {template.description}
              </p>
              <div className="mt-4 rounded-lg bg-surface-secondary p-3">
                <p className="text-xs text-text-muted line-clamp-3">
                  {template.prompt}
                </p>
              </div>
              <a
                href={`/create?template=${template.id}`}
                className="mt-4 block rounded-md bg-accent px-4 py-2 text-center text-sm font-medium text-accent-foreground transition-colors hover:bg-accent-hover"
              >
                Use template
              </a>
            </div>
          ))}
        </div>
      </div>
    </AppShell>
  );
}
