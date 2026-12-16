"use client";

import { useRef } from "react";
import dynamic from "next/dynamic";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

const HeroScene = dynamic(() => import("@/components/HeroScene").then((m) => m.HeroScene), {
  ssr: false,
  loading: () => null,
});

const STACK = ["FastAPI", "React", "Next.js", "TypeScript", "PostgreSQL", "Supabase", "Claude API", "Celery", "Redis", "WebSocket"];

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  // As the hero scrolls away: the name drifts up and the outline word slides sideways.
  const nameY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -140]);
  const outlineX = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 160]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, reduce ? 1 : 0]);
  const sceneScale = useTransform(scrollYProgress, [0, 1], [1, reduce ? 1 : 1.15]);

  return (
    <section ref={ref} id="top" className="relative overflow-hidden">
      <div className="mx-auto grid min-h-[calc(100svh-52px)] max-w-[1200px] items-center gap-6 px-5 pb-16 pt-10 sm:px-6 lg:grid-cols-[1.1fr_0.9fr]">
        <motion.div style={{ y: nameY, opacity: fade }} className="relative z-10">
          <p className="reveal reveal-1 mb-6 flex items-center gap-2.5 text-[0.9375rem] text-graphite">
            <span className="h-2 w-2 rounded-full bg-teal shadow-[0_0_12px_#34c759]" aria-hidden="true" />
            Full-stack engineer · London · open to work
          </p>
          <h1 className="reveal reveal-1 font-display text-[clamp(4.5rem,13vw,12rem)] font-bold leading-[0.86] tracking-[-0.06em] text-ink">
            Utsab
            <br />
            <motion.span style={{ x: outlineX }} className="outline-text inline-block">
              Adhikari
            </motion.span>
          </h1>
          <p className="reveal reveal-2 mt-9 max-w-[520px] text-lg leading-relaxed text-body sm:text-xl">
            I build complete products — <span className="font-semibold text-ink">API to deploy, solo.</span> FastAPI,
            React/Next.js, PostgreSQL and LLM APIs.
          </p>
          <div className="reveal reveal-3 mt-9 flex flex-wrap gap-3.5">
            <a
              href="#work"
              className="inline-flex min-h-12 items-center rounded-full bg-ink px-7 font-semibold text-paper transition-transform hover:scale-[1.03]"
            >
              See the work
            </a>
            <a
              href="#contact"
              className="inline-flex min-h-12 items-center rounded-full border border-line px-7 text-ink transition-colors hover:border-graphite"
            >
              Say hello
            </a>
          </div>
        </motion.div>

        <motion.div
          style={{ scale: sceneScale }}
          className="relative -mx-5 h-[420px] sm:-mx-6 sm:h-[520px] lg:mx-0 lg:h-[640px]"
        >
          <HeroScene />
        </motion.div>
      </div>

      {/* Moving tech strip */}
      <div className="relative border-y border-line-soft py-5" aria-label="Core stack">
        <div className="flex w-max gap-12 marquee">
          {[...STACK, ...STACK].map((t, i) => (
            <span
              key={i}
              aria-hidden={i >= STACK.length}
              className="font-display text-2xl font-medium tracking-tight text-graphite sm:text-3xl"
            >
              {t}
              <span className="ml-12 text-blueprint" aria-hidden="true">
                ✦
              </span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
