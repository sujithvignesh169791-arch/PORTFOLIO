"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { Project } from "@/content/projects";

type ModalsContextValue = {
  resumeOpen: boolean;
  openResume: () => void;
  closeResume: () => void;
  commandOpen: boolean;
  openCommand: () => void;
  closeCommand: () => void;
  assistantOpen: boolean;
  openAssistant: () => void;
  closeAssistant: () => void;
  previewProject: Project | null;
  openProjectPreview: (p: Project) => void;
  closeProjectPreview: () => void;
};

const ModalsContext = createContext<ModalsContextValue>({
  resumeOpen: false,
  openResume: () => {},
  closeResume: () => {},
  commandOpen: false,
  openCommand: () => {},
  closeCommand: () => {},
  assistantOpen: false,
  openAssistant: () => {},
  closeAssistant: () => {},
  previewProject: null,
  openProjectPreview: () => {},
  closeProjectPreview: () => {},
});

export function PortfolioModalsProvider({ children }: { children: ReactNode }) {
  const [resumeOpen, setResumeOpen] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);
  const [assistantOpen, setAssistantOpen] = useState(false);
  const [previewProject, setPreviewProject] = useState<Project | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setCommandOpen(false);
        setResumeOpen(false);
        setPreviewProject(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    const locked = resumeOpen || commandOpen || Boolean(previewProject);
    if (!locked) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [resumeOpen, commandOpen, previewProject]);

  return (
    <ModalsContext.Provider
      value={{
        resumeOpen,
        openResume: () => setResumeOpen(true),
        closeResume: () => setResumeOpen(false),
        commandOpen,
        openCommand: () => setCommandOpen(true),
        closeCommand: () => setCommandOpen(false),
        assistantOpen,
        openAssistant: () => setAssistantOpen(true),
        closeAssistant: () => setAssistantOpen(false),
        previewProject,
        openProjectPreview: (p) => setPreviewProject(p),
        closeProjectPreview: () => setPreviewProject(null),
      }}
    >
      {children}
    </ModalsContext.Provider>
  );
}

export const usePortfolioModals = () => useContext(ModalsContext);
