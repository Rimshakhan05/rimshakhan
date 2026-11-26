import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import * as en from "@/content/portfolio";
import * as fr from "@/content/portfolio.fr";

export type Lang = "en" | "fr";

const ui = {
  en: {
    nav: { work: "Work", beyond: "Beyond", skills: "Skills", contact: "Contact" },
    heroEyebrow: "Portfolio — Paris",
    heroTitle: "Communications Professional & Brand Strategist shaping global narratives.",
    play: "Play intro animation", pause: "Pause intro animation",
    profile: "Profile", education: "Education",
    work: "Selected Work", viewProject: "VIEW PROJECT", view: "View", project: "project", current: "Current project", video: "campaign video",
    toolkit: "Toolkit", toolsLabel: "Tools & platforms", languagesLabel: "Languages",
    copy: "Copy", copied: "Copied", copyAria: "Copy email address", copiedAria: "Email copied", top: "Back to the top",
    switchLabel: "Language",
  },
  fr: {
    nav: { work: "Projets", beyond: "Au-delà", skills: "Outils", contact: "Contact" },
    heroEyebrow: "Portfolio — Paris",
    heroTitle: "Professionnelle de la communication & stratège de marque qui façonne des récits globaux.",
    play: "Lancer l’animation", pause: "Mettre l’animation en pause",
    profile: "Profil", education: "Formation",
    work: "Projets Sélectionnés", viewProject: "VOIR LE PROJET", view: "Voir le projet", project: "", current: "Projet actuel", video: "vidéo de campagne",
    toolkit: "Boîte à Outils", toolsLabel: "Outils & plateformes", languagesLabel: "Langues",
    copy: "Copier", copied: "Copié", copyAria: "Copier l’adresse e-mail", copiedAria: "E-mail copié", top: "Retour en haut",
    switchLabel: "Langue",
  },
};

function build(lang: Lang) {
  const c = lang === "fr" ? { ...en, ...fr } : en;
  return { ...c, ui: ui[lang], lang };
}

type Ctx = { lang: Lang; setLang: (l: Lang) => void };
const LanguageContext = createContext<Ctx>({ lang: "en", setLang: () => {} });
const KEY = "rk-lang";

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");
  useEffect(() => {
    if (localStorage.getItem(KEY) === "fr") setLangState("fr");
  }, []);
  useEffect(() => { document.documentElement.lang = lang; }, [lang]);
  const value = useMemo(() => ({
    lang,
    setLang: (l: Lang) => { setLangState(l); localStorage.setItem(KEY, l); },
  }), [lang]);
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export const useLanguage = () => useContext(LanguageContext);
export function useContent() {
  const { lang } = useLanguage();
  return useMemo(() => build(lang), [lang]);
}
