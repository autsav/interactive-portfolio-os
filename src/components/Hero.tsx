import { PROJECTS } from "@/data/projects";

export function Hero() {
  return (
    <section id="top" className="mx-auto max-w-[1120px] px-5 pb-24 pt-24 text-center sm:px-6 sm:pb-28 sm:pt-32">
      <p className="reveal reveal-1 mb-5 text-[1.0625rem] font-semibold text-graphite">
        Full-stack engineer · London
      </p>
      <h1 className="reveal reveal-1 mx-auto max-w-[900px] text-[clamp(2.75rem,7vw,5.5rem)] font-bold leading-[1.04] tracking-[-0.035em] text-ink">
        Complete products.
        <br />
        <span className="text-blueprint-ink">API to deploy.</span> Solo.
      </h1>
      <p className="reveal reveal-2 mx-auto mt-7 max-w-[620px] text-lg leading-relaxed text-body sm:text-[1.3125rem]">
        Three years building production apps with FastAPI, React/Next.js, PostgreSQL and LLM APIs —
        from backend fundamentals to a live URL.
      </p>
      <div className="reveal reveal-3 mt-10 flex flex-wrap items-center justify-center gap-4">
        <a
          href="#work"
          className="inline-flex min-h-11 items-center rounded-full bg-blueprint px-6 text-[1.0625rem] font-medium text-white transition-colors hover:bg-blueprint-ink"
        >
          See the work
        </a>
        <a
          href="https://github.com/autsav"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center px-2 text-[1.0625rem] text-blueprint-ink hover:underline"
        >
          github.com/autsav ›
        </a>
      </div>
      <div aria-hidden="true" className="reveal reveal-3 mt-16 flex justify-center gap-3">
        {PROJECTS.map((p) => (
          <span key={p.slug} className="h-3 w-3 rounded-full" style={{ background: p.accent }} />
        ))}
      </div>
    </section>
  );
}
