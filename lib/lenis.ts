import type Lenis from "lenis";

/* Shared Lenis instance + one place that owns in-page anchor scrolling,
   so the fixed header can never cover the top of a section. */

let instance: Lenis | null = null;

export const setLenis = (l: Lenis | null) => {
  instance = l;
};
export const getLenis = () => instance;

/** Distance the header occupies, plus breathing room below it.
 *  Read from the --nav-offset custom property so the smooth-scrolled path and
 *  the CSS scroll-margin-top path can never disagree. Deliberately NOT measured
 *  from the live header box: the nav hides on scroll-down, so a measurement
 *  taken mid-click would be short and the section would land under it. */
export function headerOffset() {
  if (typeof document === "undefined") return 104;
  const raw = getComputedStyle(document.documentElement).getPropertyValue(
    "--nav-offset"
  );
  const px = parseFloat(raw);
  return Number.isFinite(px) ? px : 104;
}

/** Scroll to an in-page target, stopping clear of the header.
 *  Handles elements held inside sticky Scene containers by computing their
 *  natural document offset inside <main>, so jumping UP from a lower section
 *  still lands accurately instead of reading the stuck viewport top (0). */
export function scrollToHash(hash: string) {
  if (typeof document === "undefined") return;

  const toTop = hash === "#home" || hash === "#top" || hash === "#";
  const target = toTop ? null : document.querySelector(hash);
  if (!toTop && !target) return;

  const lenis = getLenis();

  let scrollYTarget: number | HTMLElement | null = target as HTMLElement | null;
  let offset = -headerOffset();

  if (target) {
    const hold = target.closest("[data-scene]") as HTMLElement | null;
    if (hold && getComputedStyle(hold).position === "sticky") {
      const main = hold.parentElement;
      if (main) {
        let y = main.getBoundingClientRect().top + window.scrollY;
        for (const child of Array.from(main.children)) {
          if (child === hold) break;
          y += (child as HTMLElement).getBoundingClientRect().height;
        }
        scrollYTarget = y;
        offset = 0;
      }
    }
  }

  if (lenis) {
    if (toTop) lenis.scrollTo(0, { duration: 1.1 });
    else if (typeof scrollYTarget === "number") lenis.scrollTo(scrollYTarget, { duration: 1.1 });
    else lenis.scrollTo(scrollYTarget as HTMLElement, { offset, duration: 1.1 });
  } else {
    /* reduced motion / no Lenis — scroll-margin-top in globals.css
       keeps the landing position correct here too */
    if (toTop) window.scrollTo({ top: 0 });
    else if (typeof scrollYTarget === "number") window.scrollTo({ top: scrollYTarget });
    else (scrollYTarget as HTMLElement).scrollIntoView();
  }

  if (hash && hash !== "#" && window.location.hash !== hash) {
    history.pushState(null, "", hash);
  }
}
