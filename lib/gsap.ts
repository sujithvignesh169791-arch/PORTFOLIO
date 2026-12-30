import type gsap from "gsap";
import type { ScrollTrigger as ScrollTriggerType } from "gsap/ScrollTrigger";

/* Shared motion vocabulary — 02_UX_AND_INTERACTIONS.md */
export const EASE = {
  outExpo: "expo.out",
  softInOut: "power3.inOut",
  settle: "power2.out",
} as const;

export const DUR = {
  fast: 0.2,
  base: 0.4,
  slow: 0.8,
  reveal: 1.0,
} as const;

export const STAGGER = 0.07;

export const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

type GsapBundle = {
  gsap: typeof gsap;
  ScrollTrigger: typeof ScrollTriggerType;
};

let bundlePromise: Promise<GsapBundle> | null = null;
let loadedBundle: GsapBundle | null = null;

/** Lazily loads GSAP + ScrollTrigger once on demand so mobile startup skips unused animation parse/eval. */
export function loadGsap(): Promise<GsapBundle> {
  if (!bundlePromise) {
    bundlePromise = Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(
      ([gsapMod, stMod]) => {
        const gsapInstance = gsapMod.default;
        const ScrollTrigger = stMod.ScrollTrigger;
        if (typeof window !== "undefined") {
          gsapInstance.registerPlugin(ScrollTrigger);
        }
        loadedBundle = { gsap: gsapInstance, ScrollTrigger };
        return loadedBundle;
      }
    );
  }
  return bundlePromise;
}

export function getLoadedScrollTrigger(): typeof ScrollTriggerType | null {
  return loadedBundle?.ScrollTrigger ?? null;
}

/**
 * Defer below-the-fold section entrance animations with IntersectionObserver so
 * initial mobile/desktop hydration performs zero offscreen GSAP/ScrollTrigger work.
 */
export function observeSectionReveal(
  rootEl: HTMLElement | null,
  selector: string,
  fromVars: gsap.TweenVars = { x: -28, autoAlpha: 0, duration: 0.72, stagger: 0.08 }
): () => void {
  if (!rootEl || prefersReducedMotion()) return () => {};
  const targets = Array.from(rootEl.querySelectorAll<HTMLElement>(selector));
  if (!targets.length) return () => {};

  let tween: gsap.core.Tween | null = null;
  let alive = true;
  let revealed = false;

  const observer = new IntersectionObserver(
    (entries) => {
      if (revealed || !entries.some((entry) => entry.isIntersecting)) return;
      revealed = true;
      observer.disconnect();
      void loadGsap().then(({ gsap: gsapInstance }) => {
        if (!alive) return;
        tween = gsapInstance.from(targets, {
          ...fromVars,
          ease: EASE.outExpo,
          clearProps: "transform,opacity,visibility",
        });
      });
    },
    { rootMargin: "90px 0px", threshold: 0.05 }
  );

  observer.observe(rootEl);

  return () => {
    alive = false;
    observer.disconnect();
    tween?.kill();
  };
}
