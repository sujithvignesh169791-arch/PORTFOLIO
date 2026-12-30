"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  Bot,
  Check,
  Code2,
  Copy,
  FileText,
  FolderGit2,
  Mail,
  Moon,
  Search,
  Sparkles,
  Sun,
  Trophy,
  X,
} from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import { scrollToHash } from "@/lib/lenis";
import { PERSON } from "@/lib/site";
import { useTheme } from "@/components/layout/ThemeProvider";
import { usePortfolioModals } from "./PortfolioModalsContext";

type CommandItem = {
  id: string;
  label: string;
  group: string;
  keywords: string;
  icon: React.ReactNode;
  run: () => void;
};

export default function CommandPalette() {
  const { commandOpen, closeCommand, openResume, openAssistant } = usePortfolioModals();
  const { theme, toggleTheme } = useTheme();
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(0);
  const [copied, setCopied] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (commandOpen) {
      requestAnimationFrame(() => {
        setQuery("");
        setSelected(0);
        inputRef.current?.focus();
      });
    }
  }, [commandOpen]);

  const items = useMemo<CommandItem[]>(
    () => [
      {
        id: "nav-home",
        label: "Go to Hero / Main Overview",
        group: "Sections",
        keywords: "home hero top sujithkumar",
        icon: <ArrowRight className="h-4 w-4" />,
        run: () => scrollToHash("#home"),
      },
      {
        id: "nav-about",
        label: "Go to About & Education Bento",
        group: "Sections",
        keywords: "about summary ifet cgpa",
        icon: <ArrowRight className="h-4 w-4" />,
        run: () => scrollToHash("#about"),
      },
      {
        id: "nav-skills",
        label: "Go to Interactive Skills",
        group: "Sections",
        keywords: "skills react fastapi python docker sql",
        icon: <Code2 className="h-4 w-4" />,
        run: () => scrollToHash("#skills"),
      },
      {
        id: "nav-work",
        label: "Go to Featured Projects",
        group: "Sections",
        keywords: "projects work lexiai ai monk",
        icon: <FolderGit2 className="h-4 w-4" />,
        run: () => scrollToHash("#work"),
      },
      {
        id: "nav-timeline",
        label: "Go to Career & Education Timeline",
        group: "Sections",
        keywords: "experience internship ulektz education timeline",
        icon: <ArrowRight className="h-4 w-4" />,
        run: () => scrollToHash("#timeline"),
      },
      {
        id: "nav-achievements",
        label: "Go to Hackathons & Certifications",
        group: "Sections",
        keywords: "hackathons top 10 achievements certifications",
        icon: <Trophy className="h-4 w-4" />,
        run: () => scrollToHash("#certifications"),
      },
      {
        id: "nav-github",
        label: "Go to GitHub Dashboard",
        group: "Sections",
        keywords: "github repos contributions activity",
        icon: <GitHubIcon className="h-4 w-4" />,
        run: () => scrollToHash("#github"),
      },
      {
        id: "nav-contact",
        label: "Go to Contact Section",
        group: "Sections",
        keywords: "contact email message hire",
        icon: <Mail className="h-4 w-4" />,
        run: () => scrollToHash("#contact"),
      },
      {
        id: "case-lexiai",
        label: "Open LEXIAI Case Study",
        group: "Case Studies",
        keywords: "lexiai legal rag fastapi case study",
        icon: <Sparkles className="h-4 w-4 text-(--accent)" />,
        run: () => router.push("/work/lexiai"),
      },
      {
        id: "case-aimonk",
        label: "Open AI Monk Case Study",
        group: "Case Studies",
        keywords: "ai monk interview nlp resume case study",
        icon: <Sparkles className="h-4 w-4 text-(--accent)" />,
        run: () => router.push("/work/ai-monk"),
      },
      {
        id: "action-resume",
        label: "Preview & Download Resume (PDF)",
        group: "Actions",
        keywords: "resume cv pdf preview download",
        icon: <FileText className="h-4 w-4" />,
        run: () => openResume(),
      },
      {
        id: "action-ai",
        label: "Open Ask Sujith AI Assistant",
        group: "Actions",
        keywords: "ai chat assistant q&a bot",
        icon: <Bot className="h-4 w-4 text-(--accent)" />,
        run: () => openAssistant(),
      },
      {
        id: "action-theme",
        label: theme === "dark" ? "Switch to Light Theme" : "Switch to Dark Theme",
        group: "Actions",
        keywords: "theme dark light mode toggle",
        icon: theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />,
        run: () => toggleTheme(),
      },
      {
        id: "action-copy-email",
        label: copied ? "Email Copied!" : `Copy Email (${PERSON.email})`,
        group: "Actions",
        keywords: "copy email mailto",
        icon: copied ? <Check className="h-4 w-4 text-emerald-500" /> : <Copy className="h-4 w-4" />,
        run: () => {
          navigator.clipboard?.writeText(PERSON.email);
          setCopied(true);
          setTimeout(() => setCopied(false), 1800);
        },
      },
      {
        id: "ext-github",
        label: "Open GitHub Profile ↗",
        group: "Links",
        keywords: "github external profile",
        icon: <GitHubIcon className="h-4 w-4" />,
        run: () => window.open(PERSON.githubUrl, "_blank", "noopener,noreferrer"),
      },
      {
        id: "ext-linkedin",
        label: "Open LinkedIn Profile ↗",
        group: "Links",
        keywords: "linkedin external profile",
        icon: <LinkedInIcon className="h-4 w-4" />,
        run: () => window.open(PERSON.linkedinUrl, "_blank", "noopener,noreferrer"),
      },
    ],
    [copied, openAssistant, openResume, router, theme, toggleTheme]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q) ||
        item.keywords.toLowerCase().includes(q)
    );
  }, [items, query]);

  if (!commandOpen) return null;

  const activeIndex = Math.min(selected, Math.max(0, filtered.length - 1));

  const execute = (item?: CommandItem) => {
    if (!item) return;
    if (item.id !== "action-copy-email") closeCommand();
    item.run();
  };

  return (
    <div
      className="fixed inset-0 z-140 flex items-start justify-center bg-black/50 p-4 pt-[12vh] backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeCommand();
      }}
    >
      <div className="w-full max-w-xl overflow-hidden rounded-2xl border border-(--line) bg-(--card) shadow-2xl">
        <div className="flex items-center gap-3 border-b border-(--line) px-4 py-3.5">
          <Search className="h-4 w-4 shrink-0 text-(--accent)" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelected(0);
            }}
            onKeyDown={(e) => {
              if (e.key === "ArrowDown") {
                e.preventDefault();
                setSelected((s) => (filtered.length ? (s + 1) % filtered.length : 0));
              } else if (e.key === "ArrowUp") {
                e.preventDefault();
                setSelected((s) =>
                  filtered.length ? (s - 1 + filtered.length) % filtered.length : 0
                );
              } else if (e.key === "Enter") {
                e.preventDefault();
                execute(filtered[activeIndex]);
              }
            }}
            placeholder="Search sections, projects, skills, or actions..."
            className="w-full bg-transparent text-sm font-medium text-(--ink) placeholder:text-(--ink-3) focus:outline-none"
            aria-label="Filter commands"
          />
          <button
            type="button"
            onClick={closeCommand}
            className="rounded-lg p-1.5 text-(--ink-3) hover:bg-(--accent-tint) hover:text-(--ink)"
            aria-label="Close command palette"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-[55vh] overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <p className="px-4 py-8 text-center text-sm text-(--ink-3)">
              No matching command found for &ldquo;{query}&rdquo;.
            </p>
          ) : (
            filtered.map((item, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => setSelected(idx)}
                  onClick={() => execute(item)}
                  className={`flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-sm transition-colors ${
                    isSelected
                      ? "bg-(--accent-tint) text-(--ink)"
                      : "text-(--ink-2) hover:bg-(--accent-tint)/60"
                  }`}
                >
                  <span className="flex items-center gap-3 font-medium">
                    <span className="text-(--ink-3)">{item.icon}</span>
                    {item.label}
                  </span>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-(--ink-3)">
                    {item.group}
                  </span>
                </button>
              );
            })
          )}
        </div>

        <div className="flex items-center justify-between border-t border-(--line) px-4 py-2.5 text-[11px] font-medium text-(--ink-3)">
          <span>↑↓ Navigate · ↵ Select · Esc Close</span>
          <span>Ctrl+K / ⌘K</span>
        </div>
      </div>
    </div>
  );
}
