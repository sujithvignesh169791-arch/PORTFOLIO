"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { getLenis } from "@/lib/lenis";
import { useLang } from "@/lib/i18n";
import styles from "./Nav.module.css";

/* `#home` resolves to the very top of the document (see lib/lenis.ts), so
   Home always returns to the true beginning of the portfolio. */
const LINKS = [
  { key: "nav.home", href: "#home", watch: null },
  { key: "nav.about", href: "#about", watch: "about" },
  { key: "nav.work", href: "#work", watch: "work" },
  { key: "nav.contact", href: "#contact", watch: "contact" },
];

export default function Nav() {
  const ref = useRef<HTMLElement>(null);
  const { t } = useLang();
  const [active, setActive] = useState<string | null>(null);
  /* mobile drawer — the desktop pill can't hold four links plus the toggle
     at phone widths, so below 900px navigation lives behind a menu button
     rather than being hidden entirely (which is what it was doing) */
  const [menuOpen, setMenuOpen] = useState(false);

  /* close on Escape, and lock the page behind the open drawer */
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [menuOpen]);

  /* never leave the drawer open behind a resize to desktop */
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 901px)");
    const close = () => mq.matches && setMenuOpen(false);
    mq.addEventListener("change", close);
    return () => mq.removeEventListener("change", close);
  }, []);

  useEffect(() => {
    const nav = ref.current;
    if (!nav) return;

    const ctx = gsap.context(() => {
      /* The header is PERSISTENT: it never hides. It only condenses slightly
         once the page has been scrolled, which keeps it feeling part of the
         page rather than a floating panel. */
      ScrollTrigger.create({
        start: "top top-=40",
        onUpdate: (self) => {
          nav.classList.toggle(styles.scrolled, self.scroll() > 40);
        },
        onLeaveBack: () => nav.classList.remove(styles.scrolled),
      });

      /* scroll-spy: deterministic natural-document-offset spy so sticky Scene
         holds and dynamic sections never misfire at y = 0 or bottom */
      const naturalTop = (selector: string): number | null => {
        const el = document.querySelector(selector) as HTMLElement | null;
        if (!el) return null;
        const hold = el.closest("[data-scene]") as HTMLElement | null;
        const target = hold ?? el;
        const main = target.parentElement;
        if (!main) return target.getBoundingClientRect().top + window.scrollY;
        let y = main.getBoundingClientRect().top + window.scrollY;
        for (const child of Array.from(main.children)) {
          if (child === target) return y;
          y += (child as HTMLElement).getBoundingClientRect().height;
        }
        return null;
      };

      const updateSpy = () => {
        const y = window.scrollY;
        const lead = window.innerHeight * 0.45;
        const aboutY = naturalTop("#about");
        const workY = naturalTop("#work");
        const contactY = naturalTop("#contact");

        let next: string | null = null;
        if (contactY !== null && y >= contactY - lead) next = "contact";
        else if (workY !== null && y >= workY - lead) next = "work";
        else if (aboutY !== null && y >= aboutY - lead) next = "about";

        setActive((prev) => (prev === next ? prev : next));
      };

      ScrollTrigger.create({
        start: 0,
        end: "max",
        onUpdate: updateSpy,
        onRefresh: updateSpy,
      });
      updateSpy();

      /* Refresh ScrollTrigger & Lenis when <main> height changes (e.g. dynamic chunks mounting) */
      const mainEl = document.querySelector("main");
      let refreshTimer: number | undefined;
      let lastH = mainEl?.scrollHeight ?? 0;
      const ro = mainEl
        ? new ResizeObserver(() => {
            const nextH = mainEl.scrollHeight;
            if (Math.abs(nextH - lastH) < 4) return;
            lastH = nextH;
            window.clearTimeout(refreshTimer);
            refreshTimer = window.setTimeout(() => {
              getLenis()?.resize();
              ScrollTrigger.refresh();
            }, 120);
          })
        : null;
      if (mainEl) ro?.observe(mainEl);

      return () => {
        window.clearTimeout(refreshTimer);
        ro?.disconnect();
      };
    }, nav);

    return () => ctx.revert();
  }, []);

  return (
    <header className={styles.wrap} ref={ref}>
      <div className={styles.cap}>
        <a href="#home" className={styles.logo}>
          SUJITH<i>.</i>
        </a>

        <nav className={styles.links} aria-label="Primary">
          {LINKS.map((l) => {
            const isOn = l.watch === active;
            return (
              <a
                key={l.key}
                href={l.href}
                className={isOn ? styles.on : ""}
                aria-current={isOn ? "page" : undefined}
              >
                <span className={styles.roll}>
                  <span>{t(l.key)}</span>
                  <span aria-hidden="true">{t(l.key)}</span>
                </span>
              </a>
            );
          })}
        </nav>

        <div className={styles.right}>
          <button
            type="button"
            className={`${styles.burger} ${menuOpen ? styles.burgerOpen : ""}`}
            aria-label={menuOpen ? t("nav.close") : t("nav.menu")}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            onClick={() => setMenuOpen((o) => !o)}
          >
            <span aria-hidden="true" />
            <span aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* ---------- mobile drawer ---------- */}
      <div
        className={`${styles.sheet} ${menuOpen ? styles.sheetOpen : ""}`}
        id="mobile-nav"
        hidden={!menuOpen}
      >
        <nav aria-label="Primary mobile">
          {LINKS.map((l) => (
            <a
              key={l.key}
              href={l.href}
              className={l.watch === active ? styles.sheetOn : ""}
              aria-current={l.watch === active ? "page" : undefined}
              onClick={() => setMenuOpen(false)}
            >
              {t(l.key)}
            </a>
          ))}
        </nav>
      </div>
      <button
        type="button"
        className={`${styles.scrim} ${menuOpen ? styles.scrimOn : ""}`}
        aria-label={t("nav.close")}
        tabIndex={menuOpen ? 0 : -1}
        onClick={() => setMenuOpen(false)}
      />
    </header>
  );
}
