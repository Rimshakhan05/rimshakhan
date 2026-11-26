import { useContent, useLanguage, type Lang } from "@/lib/i18n";

const LANGS: Lang[] = ["en", "fr"];

export function SiteNav() {
  const { ui } = useContent();
  const { lang, setLang } = useLanguage();
  const links = [
    { href: "#work", label: ui.nav.work },
    { href: "#beyond", label: ui.nav.beyond },
    { href: "#skills", label: ui.nav.skills },
    { href: "#contact", label: ui.nav.contact },
  ];
  return (
    <>
    <header className="fixed inset-x-0 top-0 z-50 mix-blend-difference">
      <nav className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2 px-4 py-3 sm:flex sm:justify-between sm:px-8 md:px-10">
        <a href="#top" className="min-w-0 truncate py-3 font-heavy text-sm site-nav-ink sm:text-lg md:text-xl">
          RIMSHA KHAN
        </a>
        <div className="flex shrink-0 items-center pr-[5.5rem] sm:pr-24">
          <ul className="flex gap-3 text-[0.65rem] uppercase site-nav-ink sm:gap-5 sm:text-xs md:gap-8 md:text-sm">
            {links.map((l) => (
              <li key={l.href} className={l.href === "#beyond" || l.href === "#skills" ? "hidden sm:block" : ""}>
                <a href={l.href} className="link-underline inline-flex min-h-11 items-center">{l.label}</a>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </header>
          <div role="group" aria-label={ui.switchLabel} className="fixed right-2 top-3 z-50 flex items-center font-mono text-xs text-foreground sm:right-5 md:right-7">
            {LANGS.map((l, i) => (
              <span key={l} className="flex items-center">
                {i > 0 && <span aria-hidden="true">|</span>}
                <button type="button" onClick={() => setLang(l)} aria-pressed={lang === l} data-cursor="default"
                  className={`inline-flex min-h-11 min-w-11 items-center justify-center px-2 uppercase ${lang === l ? "font-bold text-signature" : "text-foreground"}`}>
                  {l}
                </button>
              </span>
            ))}
          </div>
    </>
  );
}
