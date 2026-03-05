import { Sidebar } from "@/components/sidebar";
import { Hero } from "@/components/hero";
import { FeaturedProjects } from "@/components/featured-projects";
import { VibeApps } from "@/components/vibe-apps";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Sidebar />

      {/* Main content */}
      <main className="pt-16 lg:pl-[280px] lg:pt-0">
        <div className="mx-auto max-w-5xl px-6 py-12 lg:px-12 lg:py-16">
          <div className="flex flex-col gap-16">
            {/* Hero */}
            <Hero />

            {/* Featured Projects */}
            <FeaturedProjects />

            {/* Vibe-Coded Apps */}
            <VibeApps />

            {/* About preview */}
            <section id="about" className="pb-8">
              <h2 className="mb-4 text-3xl font-bold text-text-primary">About Me</h2>
              <div
                className="bg-surface p-6 lg:p-8"
                style={{
                  borderRadius: "var(--radius-xl)",
                  boxShadow: "var(--shadow-card)",
                }}
              >
                <p className="leading-relaxed text-text-secondary">
                  {"I'm an AI Learning Designer passionate about the intersection of artificial intelligence and education. With a background in instructional design and a love for building things, I create tools and experiences that make learning more engaging, personalised, and effective. When I'm not designing curricula, you'll find me vibe-coding little apps and exploring what's possible with the latest AI models."}
                </p>
                <a
                  href="#"
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-primary transition-colors duration-200 hover:text-primary-hover"
                >
                  {"Learn more about me"}
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </a>
              </div>
            </section>
          </div>
        </div>

        {/* Footer */}
        <footer className="border-t border-border-light px-6 py-6 text-center lg:pl-0">
          <p className="text-xs text-text-muted">
            {"© 2026 Samuel Byrne. Built with Next.js and good vibes."}
          </p>
        </footer>
      </main>
    </div>
  );
}
