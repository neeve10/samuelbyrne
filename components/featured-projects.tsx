const projects = [
  {
    title: "AI Curriculum Builder",
    description:
      "An intelligent tool that helps educators design personalised learning pathways using AI-driven content analysis.",
    tags: ["AI", "Education", "UX Design"],
    color: "var(--card-pink)",
    iconBg: "var(--accent-tint)",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
        <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
      </svg>
    ),
  },
  {
    title: "Interactive Assessment Engine",
    description:
      "A platform for creating adaptive assessments that respond to learner performance in real time.",
    tags: ["React", "Node.js", "AI"],
    color: "var(--card-mint)",
    iconBg: "#d1fae5",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    ),
  },
  {
    title: "Learner Analytics Dashboard",
    description:
      "A rich data visualisation dashboard tracking learner engagement, progress, and outcomes across courses.",
    tags: ["Data Viz", "Dashboard", "Python"],
    color: "var(--card-peach)",
    iconBg: "#fed7aa",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 3v18h18" />
        <path d="m19 9-5 5-4-4-3 3" />
      </svg>
    ),
  },
];

export function FeaturedProjects() {
  return (
    <section id="projects">
      <h2 className="mb-8 text-3xl font-bold text-text-primary">Featured Work</h2>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <article
            key={project.title}
            className="group flex flex-col bg-surface transition-all duration-200 hover:-translate-y-0.5"
            style={{
              borderRadius: "var(--radius-xl)",
              boxShadow: "var(--shadow-card)",
            }}
          >
            {/* Colored header band */}
            <div
              className="flex h-32 items-center justify-center"
              style={{
                backgroundColor: project.color,
                borderRadius: "var(--radius-xl) var(--radius-xl) 0 0",
              }}
            >
              <div
                className="flex h-12 w-12 items-center justify-center bg-surface/80"
                style={{ borderRadius: "var(--radius-md)" }}
              >
                {project.icon}
              </div>
            </div>
            {/* Content */}
            <div className="flex flex-1 flex-col p-5">
              <h3 className="text-lg font-semibold text-text-primary">{project.title}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-text-secondary">
                {project.description}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="bg-primary-tint px-2.5 py-1 text-xs font-medium text-primary"
                    style={{ borderRadius: "var(--radius-sm)" }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
