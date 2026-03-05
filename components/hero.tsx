import Image from "next/image";

export function Hero() {
  return (
    <section className="flex flex-col-reverse items-center gap-10 lg:flex-row lg:items-center lg:gap-16">
      <div className="flex-1">
        <h2
          className="text-balance text-4xl font-bold leading-tight text-text-primary lg:text-5xl"
        >
          {"Hi, I'm Samuel"}
        </h2>
        <p className="mt-4 max-w-lg text-lg leading-relaxed text-text-secondary">
          I build delightful learning experiences powered by AI and craft
          vibe-coded applications that bring ideas to life.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href="#projects"
            className="inline-flex items-center gap-2 bg-primary px-6 py-3 text-sm font-medium text-surface transition-all duration-200 hover:bg-primary-hover hover:scale-[1.02]"
            style={{ borderRadius: "var(--radius-md)" }}
          >
            View My Work
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg>
          </a>
          <a
            href="#about"
            className="inline-flex items-center gap-2 border border-border bg-surface px-6 py-3 text-sm font-medium text-text-secondary transition-all duration-200 hover:border-primary hover:text-primary"
            style={{ borderRadius: "var(--radius-md)" }}
          >
            About Me
          </a>
        </div>
      </div>
      <div className="flex-shrink-0">
        <div
          className="relative h-56 w-56 overflow-hidden lg:h-72 lg:w-72"
          style={{ borderRadius: "var(--radius-2xl)" }}
        >
          <Image
            src="/images/hero-illustration.jpg"
            alt="Abstract illustration of AI and learning design concepts"
            fill
            className="object-cover"
            priority
          />
        </div>
      </div>
    </section>
  );
}
