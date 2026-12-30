"use client";

import { useEffect, useRef, useState } from "react";
import { Command, FileText } from "lucide-react";
import { getLenis } from "@/lib/lenis";
import ThemeToggle from "./ThemeToggle";
import { usePortfolioModals } from "@/components/ui/PortfolioModalsContext";
import styles from "./Nav.module.css";

const LINKS = [
  { label: "Home", href: "#home", watch: null },
  { label: "About", href: "#about", watch: "about" },
  { label: "Skills", href: "#skills", watch: "skills" },
  { label: "Work", href: "#work", watch: "work" },
  { label: "Timeline", href: "#timeline", watch: "timeline" },
  { label: "GitHub", href: "#github", watch: "github" },
  { label: "Contact", href: "#contact", watch: "contact" },
];

export default function Nav() {
  const ref = useRef<HTMLElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<string | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const { openResume, openCommand } = usePortfolioModals();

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

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1025px)");
    const close = () => mq.matches && setMenuOpen(false);
    mq.addEventListener("change", close);
    return () => mq.removeEventListener("change", close);
  }, []);

  useEffect(() => {
    const nav = ref.current;
    const bar = progressRef.current;
    if (!nav) return;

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

    let cachedSections: { key: string; top: number }[] = [];
    let cachedMaxScroll = 1;
    let rafId = 0;

    const recomputePositions = () => {
      cachedMaxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      cachedSections = LINKS.filter((l) => l.watch)
        .map((l) => ({ key: l.watch!, top: naturalTop(`#${l.watch}`) }))
        .filter((x): x is { key: string; top: number } => x.top !== null);
    };

    const updateSpy = () => {
      rafId = 0;
      const y = window.scrollY;
      nav.classList.toggle(styles.scrolled, y > 40);

      if (bar) {
        bar.style.transform = `scaleX(${Math.min(1, Math.max(0, y / cachedMaxScroll)).toFixed(4)})`;
      }

      if (!cachedSections.length) recomputePositions();

      const lead = window.innerHeight * 0.42;
      let next: string | null = null;
      for (let i = cachedSections.length - 1; i >= 0; i--) {
        if (y >= cachedSections[i].top - lead) {
          next = cachedSections[i].key;
          break;
        }
      }
      setActive((prev) => (prev === next ? prev : next));
    };

    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(updateSpy);
    };

    const initRaf = window.requestAnimationFrame(() => {
      recomputePositions();
      updateSpy();
    });

    const onResize = () => {
      recomputePositions();
      onScroll();
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });

    const mainEl = document.querySelector("main");
    let refreshTimer: number | undefined;
    let lastH = 0;
    const ro = mainEl
      ? new ResizeObserver(() => {
          const nextH = mainEl.scrollHeight;
          if (lastH === 0) {
            lastH = nextH;
            return;
          }
          if (Math.abs(nextH - lastH) < 4) return;
          lastH = nextH;
          window.clearTimeout(refreshTimer);
          refreshTimer = window.setTimeout(() => {
            recomputePositions();
            getLenis()?.resize();
            onScroll();
          }, 120);
        })
      : null;
    if (mainEl) ro?.observe(mainEl);

    return () => {
      window.cancelAnimationFrame(initRaf);
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(refreshTimer);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      ro?.disconnect();
    };
  }, []);

  return (
    <header className={styles.wrap} ref={ref}>
      {/* Top scroll progress indicator */}
      <div className={styles.progressTrack} aria-hidden="true">
        <div className={styles.progressBar} ref={progressRef} />
      </div>

      <div className={styles.cap}>
        <a href="#home" className={styles.logo}>
          SUJITH<i>.</i>
        </a>

        <nav className={styles.links} aria-label="Primary">
          {LINKS.map((l) => {
            const isOn = l.watch === active;
            return (
              <a
                key={l.label}
                href={l.href}
                className={isOn ? styles.on : ""}
                aria-current={isOn ? "page" : undefined}
              >
                <span className={styles.roll}>
                  <span>{l.label}</span>
                  <span aria-hidden="true">{l.label}</span>
                </span>
              </a>
            );
          })}
        </nav>

        <div className={styles.right}>
          <button
            type="button"
            onClick={openCommand}
            className={styles.iconBtn}
            aria-label="Ctrl+K — Open command palette"
            title="Command palette (Ctrl+K)"
          >
            <Command className="h-3.5 w-3.5" />
            <span className={styles.kbdLabel}>Ctrl+K</span>
          </button>

          <button
            type="button"
            onClick={openResume}
            className={styles.resumeBtn}
            aria-label="Preview resume"
          >
            <FileText className="h-3.5 w-3.5" />
            <span>Resume</span>
          </button>

          <ThemeToggle />

          <button
            type="button"
            className={`${styles.burger} ${menuOpen ? styles.burgerOpen : ""}`}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            onClick={() => setMenuOpen((o) => !o)}
          >
            <span aria-hidden="true" />
            <span aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <div
        className={`${styles.sheet} ${menuOpen ? styles.sheetOpen : ""}`}
        id="mobile-nav"
        hidden={!menuOpen}
      >
        <nav aria-label="Primary mobile">
          {LINKS.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className={l.watch === active ? styles.sheetOn : ""}
              aria-current={l.watch === active ? "page" : undefined}
              onClick={() => setMenuOpen(false)}
            >
              {l.label}
            </a>
          ))}
          <button
            type="button"
            className={styles.sheetAction}
            onClick={() => {
              setMenuOpen(false);
              openResume();
            }}
          >
            Preview &amp; Download Resume
          </button>
        </nav>
      </div>
      <button
        type="button"
        className={`${styles.scrim} ${menuOpen ? styles.scrimOn : ""}`}
        aria-label="Close menu"
        tabIndex={menuOpen ? 0 : -1}
        onClick={() => setMenuOpen(false)}
      />
    </header>
  );
}
