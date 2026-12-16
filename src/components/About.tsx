// Work history included per the owner's instruction. Exact titles/dates are
// intentionally omitted rather than guessed — add them when confirmed.
const FACTS = [
  { k: "Based in", v: "London, UK" },
  { k: "Education", v: "MSc Software Engineering" },
  { k: "Previously", v: "Pagoda Labs · We Media" },
  { k: "Focus", v: "AI-forward product engineering" },
];

export function About() {
  return (
    <section id="about" className="scroll-mt-14 bg-surface px-5 py-24 sm:px-6 sm:py-28">
      <div className="mx-auto grid max-w-[1120px] gap-14 lg:grid-cols-[1fr_0.75fr]">
        <div>
          <h2 className="text-5xl font-bold text-ink sm:text-[3.5rem]">About.</h2>
          <div className="mt-8 max-w-xl space-y-5 text-lg leading-relaxed text-body sm:text-[1.1875rem]">
            <p>
              I build complete products end to end — the API, the database, the frontend, and the
              deploy. I care most about the parts that decide whether software actually works in
              production: data modelling, background jobs, auth, and clear failure modes.
            </p>
            <p>
              I&apos;ve worked at Pagoda Labs and We Media and hold an MSc in Software Engineering.
              My current focus is AI-forward products — building with FastAPI, React/Next.js and the
              Claude API.
            </p>
          </div>
        </div>
        <dl className="self-start overflow-hidden rounded-[28px] bg-paper">
          {FACTS.map((f, i) => (
            <div key={f.k} className={`px-8 py-5 ${i > 0 ? "border-t border-line-soft" : ""}`}>
              <dt className="text-sm text-graphite">{f.k}</dt>
              <dd className="mt-0.5 text-[1.0625rem] font-semibold text-ink">{f.v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
