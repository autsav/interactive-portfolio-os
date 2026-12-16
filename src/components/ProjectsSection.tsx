"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight, Github, X } from "lucide-react";
import { PROJECTS, type Project } from "@/data/projects";
import { ProjectArt } from "@/components/ProjectArt";

const HASH_PREFIX = "#work/";

function slugFromHash(): string | null {
  if (typeof window === "undefined") return null;
  const h = window.location.hash;
  if (!h.startsWith(HASH_PREFIX)) return null;
  const slug = decodeURIComponent(h.slice(HASH_PREFIX.length));
  return PROJECTS.some((p) => p.slug === slug) ? slug : null;
}

function ProjectTile({ p, onOpen }: { p: Project; onOpen: () => void }) {
  return (
    <button
      type="button"
      onClick={onOpen}
      aria-haspopup="dialog"
      className="group flex min-h-[520px] flex-col overflow-hidden rounded-[28px] bg-paper text-left transition-transform duration-500 ease-[cubic-bezier(.2,.8,.2,1)] hover:scale-[1.015] focus-visible:scale-[1.015] motion-reduce:transition-none motion-reduce:hover:scale-100"
    >
      <div className="px-8 pt-9 sm:px-10 sm:pt-10">
        <p className="text-sm font-semibold" style={{ color: p.accent }}>
          {p.kicker}
        </p>
        <h3 className="mt-2 text-[2rem] font-bold leading-[1.1] text-ink sm:text-4xl">{p.name}</h3>
        <p className="mt-3 max-w-md text-lg leading-snug text-body sm:text-[1.1875rem]">{p.oneLiner}</p>
        <p className="mt-5 text-[1.0625rem] text-blueprint-ink group-hover:underline">Look inside ›</p>
      </div>
      <div
        className="m-5 mt-8 flex min-h-[220px] flex-1 items-center justify-center rounded-[20px] sm:m-6 sm:mt-8"
        style={{ background: p.tint, ["--art-tint" as string]: p.tint }}
      >
        <div className="transition-transform duration-700 ease-[cubic-bezier(.2,.8,.2,1)] group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100">
          <ProjectArt slug={p.slug} color={p.accent} />
        </div>
      </div>
    </button>
  );
}

function ProjectSheet({
  p,
  index,
  total,
  prevName,
  nextName,
  onPrev,
  onNext,
}: {
  p: Project;
  index: number;
  total: number;
  prevName: string;
  nextName: string;
  onPrev: () => void;
  onNext: () => void;
}) {
  return (
    <>
      <div className="flex items-center justify-between gap-8 px-7 pb-10 pt-14 sm:px-14 sm:pt-14" style={{ background: p.tint, ["--art-tint" as string]: p.tint }}>
        <div className="min-w-0">
          <p className="text-sm font-semibold" style={{ color: p.accent }}>
            {p.kicker} · {index + 1} of {total}
          </p>
          <h2 id="project-sheet-title" className="mt-2 text-[2.5rem] font-bold leading-[1.04] text-ink sm:text-[3.5rem]">
            {p.name}
          </h2>
          <p className="mt-4 max-w-xl text-lg leading-snug text-body sm:text-[1.3125rem]">{p.problem}</p>
        </div>
        <div className="hidden shrink-0 sm:block">
          <ProjectArt slug={p.slug} color={p.accent} size={140} />
        </div>
      </div>

      <div className="flex flex-wrap gap-10 px-7 py-10 sm:gap-12 sm:px-14 sm:py-12">
        <div className="flex min-w-0 flex-[999_1_420px] flex-col gap-8">
          <div>
            <h3 className="label mb-2">What I built</h3>
            <p className="text-lg leading-relaxed text-ink sm:text-[1.1875rem]">{p.built}</p>
          </div>
          <div className="rounded-[18px] bg-surface px-7 py-6">
            <h3 className="label mb-2" style={{ color: p.accent }}>
              The key decision
            </h3>
            <p className="text-[1.0625rem] leading-relaxed text-ink">{p.decision}</p>
          </div>
        </div>

        <div className="flex flex-[1_1_240px] flex-col gap-7">
          <div>
            <h3 className="label mb-3">Stack</h3>
            <ul className="flex flex-wrap gap-2" aria-label="Stack">
              {p.stack.map((t) => (
                <li key={t} className="rounded-full bg-surface px-3 py-1.5 text-sm text-ink">
                  {t}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-3">
            {p.liveUrl ? (
              <a
                href={p.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-11 items-center justify-center gap-1.5 rounded-full bg-blueprint px-5 text-[1.0625rem] font-medium text-white transition-colors hover:bg-blueprint-ink"
              >
                Open live demo <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            ) : (
              <span className="flex min-h-11 items-center justify-center rounded-full bg-surface px-5 text-[1.0625rem] text-graphite">
                Demo coming soon
              </span>
            )}
            {p.repoUrl ? (
              <a
                href={p.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-11 items-center justify-center gap-1.5 rounded-full border border-line px-5 text-[1.0625rem] text-ink transition-colors hover:border-ink"
              >
                <Github size={16} aria-hidden="true" /> View code on GitHub
              </a>
            ) : (
              <p className="text-center text-sm text-graphite">Private repository</p>
            )}
            {p.caseStudy && (
              <Link
                href={`/projects/${p.slug}`}
                className="flex min-h-11 items-center justify-center text-[1.0625rem] text-blueprint-ink hover:underline"
              >
                Read the full case study ›
              </Link>
            )}
          </div>
        </div>
      </div>

      <div className="flex justify-between gap-4 border-t border-line-soft px-7 py-3 sm:px-14">
        <button type="button" onClick={onPrev} className="flex min-h-11 items-center gap-1 text-[1.0625rem] text-blueprint-ink hover:underline">
          <ChevronLeft size={18} aria-hidden="true" />
          <span className="sr-only">Previous project: </span>
          {prevName}
        </button>
        <button type="button" onClick={onNext} className="flex min-h-11 items-center gap-1 text-[1.0625rem] text-blueprint-ink hover:underline">
          <span className="sr-only">Next project: </span>
          {nextName}
          <ChevronRight size={18} aria-hidden="true" />
        </button>
      </div>
    </>
  );
}

export function ProjectsSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const lastTrigger = useRef<HTMLElement | null>(null);
  const n = PROJECTS.length;

  const setHash = useCallback((slug: string | null) => {
    const url = new URL(window.location.href);
    url.hash = slug ? `${HASH_PREFIX}${slug}` : "#work";
    window.history.replaceState(null, "", url);
  }, []);

  const open = useCallback(
    (i: number) => {
      lastTrigger.current = document.activeElement as HTMLElement | null;
      setOpenIndex(i);
      setHash(PROJECTS[i].slug);
    },
    [setHash],
  );

  const close = useCallback(() => {
    setOpenIndex(null);
    setHash(null);
  }, [setHash]);

  // Open from a shared link (#work/<slug>) and follow back/forward hash changes.
  useEffect(() => {
    const sync = () => {
      const slug = slugFromHash();
      setOpenIndex(slug ? PROJECTS.findIndex((p) => p.slug === slug) : null);
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  // Keep the native dialog in step with state.
  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    if (openIndex !== null && !d.open) d.showModal();
    if (openIndex === null && d.open) {
      d.close();
      lastTrigger.current?.focus?.();
    }
    if (openIndex !== null) d.scrollTop = 0;
  }, [openIndex]);

  const go = (delta: number) => {
    if (openIndex === null) return;
    const i = (openIndex + delta + n) % n;
    setOpenIndex(i);
    setHash(PROJECTS[i].slug);
  };

  const current = openIndex !== null ? PROJECTS[openIndex] : null;

  return (
    <section id="work" className="scroll-mt-14 bg-surface px-5 py-24 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-[1120px]">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <h2 className="text-5xl font-bold text-ink sm:text-[3.5rem]">Work.</h2>
          <p className="text-[1.0625rem] text-graphite">
            {n} shipped projects. Tap one to look inside.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {PROJECTS.map((p, i) => (
            <ProjectTile key={p.slug} p={p} onOpen={() => open(i)} />
          ))}
        </div>
      </div>

      <dialog
        ref={dialogRef}
        className="project-sheet"
        aria-labelledby="project-sheet-title"
        onClose={() => openIndex !== null && close()}
        onClick={(e) => {
          // A click on the backdrop lands on the dialog element itself.
          if (e.target === e.currentTarget) close();
        }}
      >
        {current && openIndex !== null && (
          <div className="relative">
            <button
              type="button"
              onClick={close}
              aria-label="Close"
              autoFocus
              className="absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-black/[0.06] text-ink transition-colors hover:bg-black/10"
            >
              <X size={18} aria-hidden="true" />
            </button>
            <ProjectSheet
              p={current}
              index={openIndex}
              total={n}
              prevName={PROJECTS[(openIndex - 1 + n) % n].name}
              nextName={PROJECTS[(openIndex + 1) % n].name}
              onPrev={() => go(-1)}
              onNext={() => go(1)}
            />
          </div>
        )}
      </dialog>
    </section>
  );
}
