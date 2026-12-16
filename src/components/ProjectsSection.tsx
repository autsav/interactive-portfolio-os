"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, ChevronLeft, ChevronRight, Github, X } from "lucide-react";
import { PROJECTS, type Project } from "@/data/projects";
import { ProjectArt } from "@/components/ProjectArt";
import { Reveal } from "@/components/Motion";

const HASH_PREFIX = "#work/";

function slugFromHash(): string | null {
  if (typeof window === "undefined") return null;
  const h = window.location.hash;
  if (!h.startsWith(HASH_PREFIX)) return null;
  const slug = decodeURIComponent(h.slice(HASH_PREFIX.length));
  return PROJECTS.some((p) => p.slug === slug) ? slug : null;
}

function ProjectTile({ p, onOpen }: { p: Project; onOpen: () => void }) {
  const ref = useRef<HTMLButtonElement>(null);
  const reduce = useReducedMotion();

  // 3D tilt toward the pointer, with a light that follows it across the tile.
  const onMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    const el = ref.current;
    if (!el || reduce || e.pointerType !== "mouse") return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    el.style.transform = `perspective(1000px) rotateX(${(0.5 - y) * 10}deg) rotateY(${(x - 0.5) * 12}deg) translateY(-6px)`;
    el.style.setProperty("--mx", `${x * 100}%`);
    el.style.setProperty("--my", `${y * 100}%`);
  };
  const onLeave = () => {
    const el = ref.current;
    if (el) el.style.transform = "";
  };

  return (
    <button
      ref={ref}
      type="button"
      onClick={onOpen}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      aria-haspopup="dialog"
      className="group relative flex h-full w-full flex-col gap-6 overflow-hidden rounded-[32px] bg-surface p-4 pb-8 text-left shadow-[0_0_0_1px_var(--color-line)] transition-[transform,box-shadow] duration-300 ease-out [transform-style:preserve-3d] hover:shadow-[0_0_0_1px_var(--glow),0_30px_100px_-20px_var(--glow)] focus-visible:shadow-[0_0_0_2px_var(--glow)]"
      style={{ ["--glow" as string]: p.accent }}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: `radial-gradient(420px circle at var(--mx,50%) var(--my,50%), ${p.accent}22, transparent 60%)` }}
      />
      <div
        className="relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden rounded-[22px]"
        style={{ background: p.tint, ["--art-tint" as string]: p.tint }}
      >
        <span
          aria-hidden="true"
          className="absolute h-2/3 w-2/3 rounded-full opacity-60 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
          style={{ background: p.accent }}
        />
        <div className="relative transition-transform duration-700 ease-[cubic-bezier(.2,.8,.2,1)] [transform:translateZ(40px)] group-hover:scale-110 motion-reduce:transition-none">
          <ProjectArt slug={p.slug} color="#ffffff" size={150} />
        </div>
      </div>
      <div className="relative px-4">
        <p className="text-sm font-semibold" style={{ color: p.accent }}>
          {p.kicker}
        </p>
        <h3 className="mt-2 font-display text-3xl font-bold tracking-[-0.03em] text-ink sm:text-4xl">{p.name}</h3>
        <p className="mt-2.5 max-w-md text-lg leading-snug text-graphite">{p.oneLiner}</p>
        <p className="mt-5 inline-flex items-center gap-1.5 text-[0.9375rem] font-medium text-ink">
          Step inside
          <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">
            →
          </span>
        </p>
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
      <div className="relative">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[520px]"
          style={{ background: `radial-gradient(900px 420px at 50% 0%, ${p.accent}38, transparent 70%)` }}
        />
      <div className="relative mx-auto flex max-w-[1080px] items-center justify-between gap-8 px-6 pb-10 pt-20 sm:pt-24">
        <div className="min-w-0">
          <p className="text-sm font-semibold" style={{ color: p.accent }}>
            {p.kicker} · {index + 1} of {total}
          </p>
          <h2 id="project-sheet-title" className="mt-3 font-display text-[clamp(3rem,8vw,6.5rem)] font-bold leading-[0.95] tracking-[-0.05em] text-ink">
            {p.name}
          </h2>
          <p className="mt-5 max-w-2xl text-lg leading-snug text-body sm:text-[1.375rem]">{p.problem}</p>
        </div>
        <div
          className="hidden shrink-0 items-center justify-center rounded-[32px] p-8 sm:flex"
          style={{ background: p.tint, boxShadow: `0 40px 120px -30px ${p.accent}`, ["--art-tint" as string]: p.tint }}
        >
          <ProjectArt slug={p.slug} color={p.accent} size={150} />
        </div>
      </div>
      </div>

      <div className="mx-auto flex max-w-[1080px] flex-wrap gap-10 px-6 py-10 sm:gap-12 sm:py-12">
        <div className="flex min-w-0 flex-[999_1_420px] flex-col gap-8">
          <div>
            <h3 className="label mb-2">What I built</h3>
            <p className="text-lg leading-relaxed text-ink sm:text-[1.1875rem]">{p.built}</p>
          </div>
          <div className="rounded-[20px] bg-surface px-7 py-6 shadow-[inset_0_0_0_1px_var(--color-line)]">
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
                <li key={t} className="rounded-full bg-raised px-3.5 py-1.5 text-sm text-ink">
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
                className="flex min-h-12 items-center justify-center gap-1.5 rounded-full bg-ink px-5 text-[1.0625rem] font-semibold text-paper transition-transform hover:scale-[1.02]"
              >
                Open live demo <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            ) : (
              <span className="flex min-h-12 items-center justify-center rounded-full bg-surface px-5 text-[1.0625rem] text-graphite">
                Demo coming soon
              </span>
            )}
            {p.repoUrl ? (
              <a
                href={p.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-12 items-center justify-center gap-1.5 rounded-full border border-line px-5 text-[1.0625rem] text-ink transition-colors hover:border-graphite"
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

      <div className="mx-auto flex max-w-[1080px] justify-between gap-4 border-t border-line px-6 py-4">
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

  // The big "Work." heading grows into place as the section scrolls in.
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start end", "start 30%"] });
  const headScale = useTransform(scrollYProgress, [0, 1], [reduceMotion ? 1 : 0.6, 1]);
  const headFade = useTransform(scrollYProgress, [0, 1], [reduceMotion ? 1 : 0.2, 1]);

  return (
    <section ref={sectionRef} id="work" className="scroll-mt-14 px-5 py-24 sm:px-6 sm:py-32">
      <div className="mx-auto max-w-[1200px]">
        <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
          <motion.h2
            style={{ scale: headScale, opacity: headFade }}
            className="origin-left font-display text-[clamp(4.5rem,12vw,10rem)] font-bold leading-[0.85] tracking-[-0.05em] text-ink"
          >
            Work<span className="text-blueprint">.</span>
          </motion.h2>
          <p className="text-[1.0625rem] text-graphite">{n} shipped products. Click one to step inside.</p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {PROJECTS.map((p, i) => (
            <Reveal key={p.slug} delay={(i % 2) * 0.12} className="h-full">
              <ProjectTile p={p} onOpen={() => open(i)} />
            </Reveal>
          ))}
        </div>
      </div>

      <dialog
        ref={dialogRef}
        className="project-sheet"
        aria-labelledby="project-sheet-title"
        onClose={() => openIndex !== null && close()}
      >
        {current && openIndex !== null && (
          <div className="relative">
            <button
              type="button"
              onClick={close}
              aria-label="Close"
              autoFocus
              className="fixed right-5 top-5 z-10 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-ink backdrop-blur transition-colors hover:bg-white/20"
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
