import Link from "next/link";

const NAV = [
  { href: "/#work", label: "Work" },
  { href: "/#how", label: "How I work" },
  { href: "/#about", label: "About" },
  { href: "/#contact", label: "Contact" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-line-soft bg-paper/70 backdrop-blur-xl backdrop-saturate-150">
      <div className="mx-auto flex h-13 max-w-[1120px] items-center justify-between gap-4 px-5 sm:px-6">
        <Link href="/#top" className="font-display text-lg font-bold tracking-tight text-ink">
          utsab<span className="text-blueprint">.</span>
        </Link>
        <nav aria-label="Main" className="flex items-center gap-1 sm:gap-5">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="hidden px-1 py-2 text-sm text-graphite transition-colors hover:text-ink sm:inline-block"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/#contact"
            className="rounded-full bg-ink px-4 py-1.5 text-[0.8125rem] font-semibold text-paper sm:hidden"
          >
            Contact
          </Link>
        </nav>
      </div>
    </header>
  );
}
