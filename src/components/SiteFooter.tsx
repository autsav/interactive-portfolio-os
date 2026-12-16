export function SiteFooter() {
  return (
    <footer className="px-5 pb-10 sm:px-6">
      <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-4 border-t border-line-soft pt-6 text-xs text-graphite">
        <p>© {new Date().getFullYear()} Utsab Adhikari · London, UK</p>
        <a href="https://github.com/autsav" target="_blank" rel="noopener noreferrer" className="hover:text-ink hover:underline">
          github.com/autsav
        </a>
      </div>
    </footer>
  );
}
