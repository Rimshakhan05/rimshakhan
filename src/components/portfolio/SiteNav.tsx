const links = [
  { href: "#work", label: "Work" },
  { href: "#beyond", label: "Beyond" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

export function SiteNav() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 mix-blend-difference">
      <nav className="flex items-center justify-between px-6 py-5 text-foreground md:px-10">
        <a href="#top" className="shrink-0 font-heavy text-base sm:text-lg md:text-xl">
          RIMSHA KHAN
        </a>
        <ul className="flex gap-3 text-[0.65rem] uppercase sm:gap-5 sm:text-xs md:gap-8 md:text-sm">
          {links.map((l) => (
            <li
              key={l.href}
              className={l.href === "#beyond" || l.href === "#skills" ? "hidden sm:block" : ""}
            >
              <a href={l.href} className="link-underline">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
