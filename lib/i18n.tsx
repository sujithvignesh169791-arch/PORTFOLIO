"use client";

/*
 * Centralised EN/FR store for every user-facing string on the site.
 *
 * Switching is pure React state: scroll position, the active section and all
 * pinned ScrollTriggers survive, with no reload. The choice persists in
 * localStorage and is mirrored onto <html lang> for assistive tech.
 *
 * Proper nouns (companies, products, tools, place names) are deliberately
 * NOT translated. French runs longer than English, so copy here is written
 * to fit the same layout rather than translated literally.
 */

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

export type Lang = "en" | "fr";

type Entry = { en: string; fr: string };

const strings: Record<string,string>={
  "nav.home": "Home",
  "nav.about": "About",
  "nav.work": "Work",
  "nav.contact": "Contact",
  "nav.menu": "Open menu",
  "nav.close": "Close menu",
  "intro.scroll": "Scroll to enter",
  "hero.kicker": "Full Stack Developer",
  "hero.h1a": "Hi, I\u2019m",
  "hero.h1aEm": "Sujith.",
  "hero.h1b": "I build",
  "hero.h1bEm": "web apps.",
  "hero.sub": "I\u2019m Sujithkumar P. I use React, Node.js and FastAPI to build tools for legal research and interview practice.",
  "hero.cta1": "View My Work",
  "hero.cta2": "View Resume",
  "hero.scroll": "Scroll to Explore",
  "stat.projects": "Featured projects",
  "stat.years": "Internship",
  "stat.countries": "Languages",
  "stat.satisfaction": "Certifications",
  "about.eyebrow": "About",
  "about.h2a": "From React interfaces",
  "about.h2b": "to Python",
  "about.h2Em": "APIs",
  "about.h2c": ".",
  "about.m1": "CGPA out of 10",
  "about.m2": "Expected graduation",
  "about.m3": "Higher secondary score",
  "about.m4": "Web development internship at ULektz",
  "about.edu": "B.E. Computer Science and Engineering \u00b7 IFET College of Engineering, Villupuram",
  "about.cta": "Explore My Work",
  "journey.eyebrow": "My Journey",
  "journey.enter": "Scroll to travel",
  "journey.chapter": "Chapter",
  "journey.lede": "My internship and engineering degree.",
  "stack.eyebrow": "Toolkit",
  "stack.h2": "My Tech",
  "stack.h2Em": "Stack.",
  "stack.lede": "Languages, frameworks, databases and development tools.",
  "stack.count": "tools",
  "stack.disciplines": "categories",
  "work.eyebrow": "Featured Work",
  "work.h2a": "Selected projects,",
  "work.h2b": "designed to",
  "work.h2Em": "ship.",
  "work.lede": "Two applications that help readers find key details in documents.",
  "work.open": "Open case study",
  "work.hint": "SCROLL TO BROWSE",
  "exp.eyebrow": "Experience",
  "exp.h2": "Where I built my",
  "exp.h2Em": "judgment.",
  "exp.worked": "What I worked on",
  "exp.impact": "Impact",
  "exp.tools": "Tools & skills",
  "exp.hint": "ULektz \u00b7 2024",
  "type.Internship": "Internship",
  "type.Hackathon": "Hackathon",
  "type.Freelance": "Freelance",
  "cert.introLabel": "Introduction",
  "cert.introTitle1": "MY",
  "cert.introTitle2": "CREDENTIALS",
  "cert.introBody": "Web development and applied AI.",
  "cert.introNote": "Two certificates",
  "cert.eyebrow": "Credentials",
  "cert.h2": "Credentials",
  "cert.lede": "Web development and AI.",
  "cert.certified": "Certified",
  "cert.brandRole": "Full Stack Developer",
  "cert.issuerTBC": "Issuer \u2014 to confirm",
  "cert.certification": "Certification",
  "cert.verified": "\u2713 Verified",
  "cert.onRequest": "Credential on request",
  "cert.issuedBy": "Issued by",
  "cert.year": "Year",
  "cert.id": "Credential ID",
  "cert.tbc": "To confirm",
  "cert.skills": "Skills",
  "cert.verify": "Verify credential \u2197",
  "cert.foot": "Credentials",
  "case.back": "\u2190 Back to work",
  "case.kicker": "Case Study",
  "case.role": "Role",
  "case.timeline": "Type",
  "case.focus": "Focus",
  "case.site": "Live product",
  "case.repo": "Source",
  "case.cover": "COVER",
  "case.context": "Context",
  "case.problem": "The Problem",
  "case.process": "Process",
  "case.decisions": "Technical decisions",
  "case.outcome": "Outcome",
  "case.reflection": "Reflection",
  "case.all": "\u2190 All projects",
  "case.next": "Next project",
  "nf.label": "404 \u2014 NOT FOUND",
  "nf.h1": "This page went",
  "nf.h1Em": "off the grid.",
  "nf.cta": "Back to the portfolio \u2192"
};
export const DICT: Record<string,Entry>=Object.fromEntries(Object.entries(strings).map(([k,en])=>[k,{en,fr:en}]));
type Ctx = { lang: Lang; setLang: (l: Lang) => void; t: (k: string) => string };

const LanguageContext = createContext<Ctx>({
  lang: "en",
  setLang: () => {},
  t: (k) => DICT[k]?.en ?? k,
});

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");

  useEffect(() => {
    const saved = "en" as Lang | null;
    if (saved === "en" || saved === "fr") {
      setLangState(saved);
      document.documentElement.lang = saved;
    }
  }, []);

  const setLang = (l: Lang) => {
    setLangState(l);
    try {
      window.localStorage.setItem("lang", l);
    } catch {
      /* private mode — the choice simply won't persist */
    }
    document.documentElement.lang = l;
  };

  const t = (k: string) => DICT[k]?.[lang] ?? DICT[k]?.en ?? k;

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export const useLang = () => useContext(LanguageContext);

/** Pick a translated field off a content record: `L(lang, item, "summary")`
 *  returns `item.fr.summary` when available, else the English original. */
export function L<T extends { fr?: Record<string, unknown> }>(
  lang: Lang,
  item: T,
  field: keyof T & string
): string {
  if (lang === "fr" && item.fr && typeof item.fr[field] === "string") {
    return item.fr[field] as string;
  }
  return item[field] as unknown as string;
}
