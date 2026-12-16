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
        className="inline-flex min-h-9 items-center gap-2 text-[0.9375rem] text-[#f5f5f7] transition-colors hover:text-white hover:underline"
      >
        <Icon size={16} aria-hidden /> {label} <ArrowUpRight size={13} aria-hidden />
      </a>
    );
  }
  return (
    <span className="inline-flex min-h-9 items-center gap-2 text-[0.9375rem] text-[#a1a1a6]">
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
    <section id="contact" className="scroll-mt-14 bg-ink px-5 py-24 text-[#f5f5f7] sm:px-6 sm:py-32">
      <div className="mx-auto max-w-[1120px] text-center">
        <h2 className="text-[clamp(2.5rem,6vw,4rem)] font-bold text-[#f5f5f7]">Let&apos;s build something.</h2>
        <p className="mx-auto mt-5 max-w-[520px] text-lg leading-relaxed text-[#a1a1a6] sm:text-[1.1875rem]">
          Hiring for a role, or need something built end to end — an API, a web app, an AI feature?
          Email me a sentence about it.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <a
            href={`mailto:${CONTACT.email}`}
            className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#f5f5f7] px-6 text-[1.0625rem] font-medium text-ink transition-colors hover:bg-white"
          >
            <Mail size={17} aria-hidden /> {CONTACT.email}
          </a>
          <button
            onClick={copyEmail}
            className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-[#6e6e73] px-5 text-[1.0625rem] text-[#f5f5f7] transition-colors hover:border-[#f5f5f7]"
            aria-label={copied ? "Email address copied" : "Copy email address"}
          >
            {copied ? <Check size={16} aria-hidden /> : <Copy size={16} aria-hidden />}
            {copied ? "Copied" : "Copy"}
          </button>
        </div>

        <div className="mx-auto mt-16 grid max-w-[760px] gap-4 text-left sm:grid-cols-2">
          <div className="rounded-[24px] bg-white/[0.06] p-7">
            <p className="text-sm font-semibold text-[#a1a1a6]">Hiring for a role</p>
            <div className="mt-4 flex flex-col gap-1">
              <MaybeLink href={CONTACT.linkedin} icon={Linkedin} label="LinkedIn" />
              <MaybeLink href={CONTACT.cv} icon={FileText} label="Download CV (PDF)" />
              <MaybeLink href={CONTACT.github} icon={Github} label="GitHub" />
            </div>
          </div>
          <div className="rounded-[24px] bg-white/[0.06] p-7">
            <p className="text-sm font-semibold text-[#a1a1a6]">Have a project</p>
            <div className="mt-4 flex flex-col gap-1">
              <MaybeLink href={CONTACT.upwork} icon={Briefcase} label="Upwork profile" />
              <a
                href={`mailto:${CONTACT.email}`}
                className="inline-flex min-h-9 items-center gap-2 text-[0.9375rem] text-[#f5f5f7] hover:underline"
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
