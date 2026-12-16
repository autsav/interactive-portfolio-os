// One simple line drawing per project, in the project's accent colour.
// Decorative only — the project name carries the meaning.

export function ProjectArt({ slug, color, size = 180 }: { slug: string; color: string; size?: number }) {
  const common = {
    fill: "none",
    stroke: color,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
    focusable: false,
  };

  switch (slug) {
    case "ai-lms": // mastery rings
      return (
        <svg width={size} height={size} viewBox="0 0 180 180" strokeWidth={10} {...common}>
          <circle cx="90" cy="90" r="75" opacity="0.18" />
          <path d="M90 15a75 75 0 0 1 71 52" />
          <circle cx="90" cy="90" r="50" opacity="0.18" />
          <path d="M90 40a50 50 0 1 1-46 70" />
          <circle cx="90" cy="90" r="25" opacity="0.18" />
          <path d="M90 65a25 25 0 1 1-25 25" />
        </svg>
      );
    case "visatrack": // document with a check
      return (
        <svg width={size} height={size} viewBox="0 0 180 180" strokeWidth={8} {...common}>
          <rect x="40" y="20" width="100" height="140" rx="14" />
          <circle cx="90" cy="72" r="22" opacity="0.35" />
          <path d="M62 118h56M62 136h36" opacity="0.35" />
          <circle cx="132" cy="138" r="26" fill="var(--art-tint, #fff)" />
          <path d="M120 138l8 8 16-17" />
        </svg>
      );
    case "ai-influencer-generator": // the same persona, three times
      return (
        <svg width={(size * 220) / 180} height={size} viewBox="0 0 220 180" strokeWidth={8} {...common}>
          <circle cx="60" cy="72" r="26" opacity="0.3" />
          <path d="M20 150c4-28 20-42 40-42s36 14 40 42" opacity="0.3" />
          <circle cx="110" cy="72" r="26" opacity="0.6" />
          <path d="M70 150c4-28 20-42 40-42s36 14 40 42" opacity="0.6" />
          <circle cx="160" cy="72" r="26" />
          <path d="M120 150c4-28 20-42 40-42s36 14 40 42" />
        </svg>
      );
    case "citesnap": // lines of text and a quote mark
      return (
        <svg width={(size * 200) / 180} height={size} viewBox="0 0 200 180" strokeWidth={8} {...common}>
          <path d="M30 40h140M30 70h110M30 100h130" opacity="0.3" />
          <path d="M44 130h46M44 152h72" />
          <path d="M150 120c-10 4-14 12-14 22h16v18h-20v-16c0-16 6-26 18-30M184 120c-10 4-14 12-14 22h16v18h-20v-16c0-16 6-26 18-30" />
        </svg>
      );
    default:
      return (
        <svg width={size} height={size} viewBox="0 0 180 180" strokeWidth={8} {...common}>
          <circle cx="90" cy="90" r="60" />
        </svg>
      );
  }
}
