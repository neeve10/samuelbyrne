const vibeApps = [
  {
    title: "Prompt Playground",
    description:
      "A sandbox for experimenting with AI prompts, comparing outputs, and refining your prompt engineering skills.",
    color: "var(--card-lavender)",
    tag: "AI Tool",
    href: "#",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
      </svg>
    ),
  },
  {
    title: "Study Buddy",
    description:
      "An AI-powered flashcard and spaced repetition app that adapts to your learning pace and retention patterns.",
    color: "var(--card-teal)",
    tag: "Learning App",
    href: "#",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />
      </svg>
    ),
  },
  {
    title: "Mood Journal",
    description:
      "A calming daily journal with AI-generated reflections and mood tracking visualisations over time.",
    color: "var(--card-yellow)",
    tag: "Wellbeing",
    href: "#",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <path d="M8 14s1.5 2 4 2 4-2 4-2" />
        <line x1="9" x2="9.01" y1="9" y2="9" />
        <line x1="15" x2="15.01" y1="9" y2="9" />
      </svg>
    ),
  },
];

export function VibeApps() {
  return (
    <section>
      <div className="mb-8 flex items-end justify-between">
        <div>
          <h2 className="text-3xl font-bold text-text-primary">Vibe-Coded Apps</h2>
          <p className="mt-2 text-sm text-text-secondary">
            Little experiments built with vibes and curiosity
          </p>
        </div>
      </div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {vibeApps.map((app) => (
          <a
            key={app.title}
            href={app.href}
            className="group relative flex flex-col overflow-hidden bg-surface transition-all duration-200 hover:-translate-y-0.5"
            style={{
              borderRadius: "var(--radius-xl)",
              boxShadow: "var(--shadow-card)",
            }}
          >
            {/* Colored accent stripe */}
            <div
              className="h-2 w-full"
              style={{ backgroundColor: app.color }}
            />
            <div className="flex flex-1 flex-col p-5">
              <div className="mb-3 flex items-center gap-3">
                <div
                  className="flex h-10 w-10 items-center justify-center"
                  style={{
                    backgroundColor: app.color,
                    borderRadius: "var(--radius-md)",
                    opacity: 0.7,
                  }}
                >
                  {app.icon}
                </div>
                <span
                  className="bg-primary-tint px-2.5 py-1 text-xs font-medium text-primary"
                  style={{ borderRadius: "var(--radius-full)" }}
                >
                  {app.tag}
                </span>
              </div>
              <h3 className="text-lg font-semibold text-text-primary group-hover:text-primary transition-colors duration-200">
                {app.title}
              </h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-text-secondary">
                {app.description}
              </p>
              <div className="mt-4 flex items-center gap-1 text-xs font-medium text-primary opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                Try it out
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </div>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
