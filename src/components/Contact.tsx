"use client";

import { useState } from "react";
import { Mail, Copy, Check, ArrowUpRight, Github, Linkedin, FileText, Briefcase } from "lucide-react";

// Fill these in when available — until then they render as clearly-marked
// "soon" placeholders rather than links that 404.
const CONTACT = {
  email: "autsav73@gmail.com",
  github: "https://github.com/autsav",
  linkedin: null as string | null,
  upwork: null as string | null,
  cv: null as string | null, // path to a PDF in /public, e.g. "/utsab-adhikari-cv.pdf"
};

function MaybeLink({
  href,
  icon: Icon,
  label,
}: {
  href: string | null;
  icon: React.ComponentType<{ size?: number; "aria-hidden"?: boolean }>;
  label: string;
}) {
  if (href) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex min-h-9 items-center gap-2 text-[0.9375rem] text-ink transition-colors hover:underline"
      >
        <Icon size={16} aria-hidden /> {label} <ArrowUpRight size={13} aria-hidden />
      </a>
    );
  }
  return (
    <span className="inline-flex min-h-9 items-center gap-2 text-[0.9375rem] text-graphite">
      <Icon size={16} aria-hidden /> {label} <span className="text-xs uppercase tracking-wider">soon</span>
    </span>
  );
}

export function Contact() {
  const [copied, setCopied] = useState(false);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(CONTACT.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard blocked — the mailto link still works */
    }
  }

  return (
    <section id="contact" className="relative scroll-mt-14 overflow-hidden border-t border-line-soft px-5 py-24 text-ink sm:px-6 sm:py-36">
      <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-24 h-[420px] w-[820px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(79,140,255,0.22),transparent)] blur-2xl" />
      <div className="relative mx-auto max-w-[1200px]">
        <h2 className="font-display text-[clamp(3.5rem,10vw,8.5rem)] font-bold leading-[0.9] tracking-[-0.05em] text-ink">
          Let&apos;s build
          <br />
          <span className="outline-text">something.</span>
        </h2>
        <p className="mt-7 max-w-[560px] text-lg leading-relaxed text-graphite sm:text-[1.1875rem]">
          Hiring for a role, or need something built end to end — an API, a web app, an AI feature?
          Email me a sentence about it.
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-3">
          <a
            href={`mailto:${CONTACT.email}`}
            className="inline-flex min-h-13 items-center gap-2 rounded-full bg-ink px-7 text-[1.0625rem] font-semibold text-paper transition-transform hover:scale-[1.03]"
          >
            <Mail size={17} aria-hidden /> {CONTACT.email}
          </a>
          <button
            onClick={copyEmail}
            className="inline-flex min-h-13 items-center gap-1.5 rounded-full border border-line px-6 text-[1.0625rem] text-ink transition-colors hover:border-graphite"
            aria-label={copied ? "Email address copied" : "Copy email address"}
          >
            {copied ? <Check size={16} aria-hidden /> : <Copy size={16} aria-hidden />}
            {copied ? "Copied" : "Copy"}
          </button>
        </div>

        <div className="mt-16 grid max-w-[760px] gap-4 sm:grid-cols-2">
          <div className="rounded-[24px] bg-surface p-7 shadow-[0_0_0_1px_var(--color-line)]">
            <p className="text-sm font-semibold text-graphite">Hiring for a role</p>
            <div className="mt-4 flex flex-col gap-1">
              <MaybeLink href={CONTACT.linkedin} icon={Linkedin} label="LinkedIn" />
              <MaybeLink href={CONTACT.cv} icon={FileText} label="Download CV (PDF)" />
              <MaybeLink href={CONTACT.github} icon={Github} label="GitHub" />
            </div>
          </div>
          <div className="rounded-[24px] bg-surface p-7 shadow-[0_0_0_1px_var(--color-line)]">
            <p className="text-sm font-semibold text-graphite">Have a project</p>
            <div className="mt-4 flex flex-col gap-1">
              <MaybeLink href={CONTACT.upwork} icon={Briefcase} label="Upwork profile" />
              <a
                href={`mailto:${CONTACT.email}`}
                className="inline-flex min-h-9 items-center gap-2 text-[0.9375rem] text-ink hover:underline"
              >
                <Mail size={16} aria-hidden /> Email me
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
