import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/Motion";

interface Item {
  title: string;
  body: string;
  evidence?: { label: string; href: string };
}

// Three statements, each backed by something shipped — no skill bars, no
// numbers that can't be defended.
const ITEMS: Item[] = [
  {
    title: "I ship end to end",
    body: "Schema and API through to a deployed URL, done myself. The projects above are solo builds, not team hand-offs.",
  },
  {
    title: "AI-augmented, and I build the tooling",
    body: "I work with Claude Code daily and build my own agent tools — like an LLM job pipeline that scrapes, scores with the Claude API, and automates applications with Playwright.",
    evidence: { label: "autoapply-agent", href: "https://github.com/autsav/autoapply-agent" },
  },
  {
    title: "Backend fundamentals first",
    body: "Typed APIs, Postgres schema design, background jobs and auth before UI polish — like the Celery/Redis job pipeline behind AI Influencer Generator.",
  },
];

export function HowIWork() {
  return (
    <section id="how" className="scroll-mt-14 px-5 py-24 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-[1120px]">
        <h2 className="mb-16 font-display text-[clamp(3.5rem,8vw,6.5rem)] font-bold leading-[0.9] tracking-[-0.05em] text-ink">
          How I <span className="outline-text">work.</span>
        </h2>
        <div className="grid gap-12 md:grid-cols-3">
          {ITEMS.map((item, i) => (
            <Reveal key={item.title} delay={i * 0.12}>
              <p className="mb-4 font-display text-6xl font-bold tracking-[-0.04em] text-raised [-webkit-text-stroke:1px_var(--color-line)]">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="font-display text-2xl font-bold tracking-[-0.02em] text-ink">{item.title}.</h3>
              <p className="mt-3 text-[1.0625rem] leading-relaxed text-body">{item.body}</p>
              {item.evidence && (
                <a
                  href={item.evidence.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-1 text-[0.9375rem] text-blueprint-ink hover:underline"
                >
                  {item.evidence.label} <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              )}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
