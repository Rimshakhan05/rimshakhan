const links = [
  { href: "#work", label: "Work" },
  { href: "#beyond", label: "Beyond" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

export function SiteNav() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 mix-blend-difference">
      <nav className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-5 py-3 text-foreground sm:flex sm:justify-between sm:px-8 md:px-10">
        <a href="#top" className="min-w-0 truncate py-3 font-heavy text-base sm:text-lg md:text-xl">
          RIMSHA KHAN
        </a>
        <ul className="flex shrink-0 gap-3 text-[0.65rem] uppercase sm:gap-5 sm:text-xs md:gap-8 md:text-sm">
          {links.map((l) => (
            <li
              key={l.href}
              className={l.href === "#beyond" || l.href === "#skills" ? "hidden sm:block" : ""}
            >
              <a href={l.href} className="link-underline inline-flex min-h-11 items-center">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
