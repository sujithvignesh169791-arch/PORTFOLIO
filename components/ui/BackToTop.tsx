"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { scrollToHash } from "@/lib/lenis";
import { usePortfolioModals } from "@/components/ui/PortfolioModalsContext";

export default function BackToTop() {
  const [passedAbout, setPassedAbout] = useState(false);
  const { assistantOpen } = usePortfolioModals();

  useEffect(() => {
    let rafId = 0;

    const evaluate = () => {
      rafId = 0;
      const aboutEl = document.getElementById("about");
      if (aboutEl) {
        // Only reveal once the user has scrolled completely past the About section
        const rect = aboutEl.getBoundingClientRect();
        setPassedAbout(rect.bottom <= 100);
      } else {
        setPassedAbout(window.scrollY > window.innerHeight * 0.7);
      }
    };

    const scheduleEval = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(evaluate);
    };

    scheduleEval();
    window.addEventListener("scroll", scheduleEval, { passive: true });
    window.addEventListener("resize", scheduleEval, { passive: true });
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", scheduleEval);
      window.removeEventListener("resize", scheduleEval);
    };
  }, []);

  const visible = passedAbout && !assistantOpen;

  return (
    <button
      type="button"
      onClick={() => scrollToHash("#home")}
      aria-label="Back to top"
      aria-hidden={!visible}
      tabIndex={visible ? 0 : -1}
      title="Back to top"
      className={`fixed bottom-[max(1rem,env(safe-area-inset-bottom))] left-4 sm:left-6 z-85 inline-flex h-11 w-11 items-center justify-center rounded-full border border-(--line) bg-(--card-glass) text-(--ink) shadow-lg backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-(--accent) hover:text-(--accent) ${
        visible ? "pointer-events-auto opacity-100 scale-100" : "pointer-events-none opacity-0 scale-90"
      }`}
    >
      <ArrowUp className="h-4 w-4" />
    </button>
  );
}
