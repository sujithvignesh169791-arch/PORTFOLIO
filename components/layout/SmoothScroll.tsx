"use client";

import { useEffect, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import type Lenis from "lenis";
import { loadGsap, getLoadedScrollTrigger, prefersReducedMotion } from "@/lib/gsap";
import { setLenis, getLenis, scrollToHash } from "@/lib/lenis";

/* Single rAF loop: Lenis drives ScrollTrigger on desktop/fine-pointer devices.
   Narrow mobile devices rely on native hardware touch momentum and skip eager Lenis/GSAP init. */
export default function SmoothScroll({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  useEffect(() => {
    let alive = true;
    let lenis: Lenis | null = null;
    let raf: ((time: number) => void) | null = null;
    let tickerTimer: number | undefined;
    let removeTicker: (() => void) | null = null;

    const compactTouch = window.matchMedia(
      "(max-width: 767px), (hover: none) and (pointer: coarse)"
    ).matches;

    if (!prefersReducedMotion() && !compactTouch) {
      const initLenis = async () => {
        const [{ default: LenisCtor }, { gsap, ScrollTrigger }] = await Promise.all([
          import("lenis"),
          loadGsap(),
        ]);
        if (!alive) return;
        lenis = new LenisCtor({ lerp: 0.1, wheelMultiplier: 1 });
        lenis.on("scroll", ScrollTrigger.update);
        raf = (time: number) => lenis?.raf(time * 1000);
        gsap.ticker.add(raf);
        gsap.ticker.lagSmoothing(0);
        removeTicker = () => {
          if (raf) gsap.ticker.remove(raf);
        };
        setLenis(lenis);
      };
      tickerTimer = window.setTimeout(() => void initLenis(), 60);
    }

    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey)
        return;
      const link = (e.target as Element)?.closest?.<HTMLAnchorElement>("a[href]");
      const href = link?.getAttribute("href");
      if (!href || !href.startsWith("#")) return;
      e.preventDefault();
      scrollToHash(href);
    };
    document.addEventListener("click", onClick);

    return () => {
      alive = false;
      window.clearTimeout(tickerTimer);
      document.removeEventListener("click", onClick);
      removeTicker?.();
      lenis?.destroy();
      setLenis(null);
    };
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      getLenis()?.resize();
      getLoadedScrollTrigger()?.refresh();
      if (window.location.hash) {
        scrollToHash(window.location.hash);
      }
    }, 120);
    return () => window.clearTimeout(timer);
  }, [pathname]);

  return <>{children}</>;
}
