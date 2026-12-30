"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { usePortfolioModals } from "@/components/ui/PortfolioModalsContext";

const CommandPalette = dynamic(() => import("@/components/ui/CommandPalette"), { ssr: false });
const ResumeModal = dynamic(() => import("@/components/ui/ResumeModal"), { ssr: false });
const ProjectPreviewModal = dynamic(
  () => import("@/components/ui/ProjectPreviewModal"),
  { ssr: false }
);
const BackToTop = dynamic(() => import("@/components/ui/BackToTop"), { ssr: false });
const PortfolioAssistant = dynamic(
  () => import("@/components/ui/PortfolioAssistant"),
  { ssr: false }
);

export default function DeferredOverlays() {
  const { commandOpen, resumeOpen, previewProject, assistantOpen } = usePortfolioModals();
  const [chromeReady, setChromeReady] = useState(false);

  useEffect(() => {
    const win = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    const show = () => setChromeReady(true);
    const id = win.requestIdleCallback
      ? win.requestIdleCallback(show, { timeout: 1400 })
      : window.setTimeout(show, 800);

    window.addEventListener("scroll", show, { once: true, passive: true });
    return () => {
      if (win.cancelIdleCallback) win.cancelIdleCallback(id);
      else window.clearTimeout(id);
      window.removeEventListener("scroll", show);
    };
  }, []);

  const showFloatingChrome = chromeReady || assistantOpen;

  return (
    <>
      {commandOpen && <CommandPalette />}
      {resumeOpen && <ResumeModal />}
      {previewProject && <ProjectPreviewModal />}
      {showFloatingChrome && (
        <>
          <BackToTop />
          <PortfolioAssistant />
        </>
      )}
    </>
  );
}
