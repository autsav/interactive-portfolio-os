export function SiteFooter() {
  return (
    <footer className="bg-ink px-5 pb-10 sm:px-6">
      <div className="mx-auto flex max-w-[1120px] flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-[#a1a1a6]">
        <p>© {new Date().getFullYear()} Utsab Adhikari · London, UK</p>
        <a href="https://github.com/autsav" target="_blank" rel="noopener noreferrer" className="hover:text-[#f5f5f7] hover:underline">
          github.com/autsav
        </a>
      </div>
    </footer>
  );
}
