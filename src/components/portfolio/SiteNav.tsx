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
        <a href="#top" className="font-heavy text-lg tracking-tight md:text-xl">
          RIMSHA KHAN
        </a>
        <ul className="flex gap-5 text-xs uppercase tracking-[0.16em] md:gap-8 md:text-sm">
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
