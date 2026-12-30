"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  Brain,
  Code2,
  Cpu,
  Database,
  Globe,
  Layers,
  Server,
  Sparkles,
  Users,
  Wrench,
} from "lucide-react";
import { observeSectionReveal } from "@/lib/gsap";
import { SkillBrandIcon } from "@/components/ui/BrandIcons";
import {
  SKILL_CATEGORIES,
  SPOKEN_LANGUAGES,
  TOOLS,
  type SkillCategory,
  type Tool,
} from "@/content/stack";

const CATEGORY_ICONS: Record<SkillCategory, React.ComponentType<{ className?: string }>> = {
  Programming: Code2,
  "Frontend Development": Globe,
  "Backend Development": Server,
  Databases: Database,
  "Artificial Intelligence": Brain,
  "Development Tools": Wrench,
  "Core Concepts": Cpu,
  "Soft Skills": Users,
};

const PROJECT_SLUGS: Record<string, string> = {
  LEXIAI: "/work/lexiai",
  "AI Monk": "/work/ai-monk",
};

export default function DesignStack() {
  const root = useRef<HTMLElement>(null);
  const [activeCategory, setActiveCategory] = useState<"All" | SkillCategory>("All");
  const [selectedSkill, setSelectedSkill] = useState<Tool | null>(TOOLS[3]); // React.js default

  const filteredTools = useMemo(
    () =>
      activeCategory === "All"
        ? TOOLS
        : TOOLS.filter((tool) => tool.category === activeCategory),
    [activeCategory]
  );

  useEffect(
    () =>
      observeSectionReveal(root.current, "[data-skill-reveal]", {
        x: -24,
        autoAlpha: 0,
        duration: 0.7,
        stagger: 0.06,
      }),
    []
  );

  return (
    <section id="skills" ref={root} className="cv-section relative z-5 py-20 lg:py-24">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        {/* Header */}
        <div data-skill-reveal className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-3 text-xs font-extrabold uppercase tracking-[0.2em] text-(--ink-3)">
              <span className="text-(--accent-text)">02</span>
              Interactive Skills &amp; Toolkit
            </p>
            <h2 className="mt-3 text-3xl font-black tracking-tight text-(--ink) sm:text-5xl">
              Verified Technical{" "}
              <em className="font-serif font-normal italic text-(--accent)">
                Capabilities.
              </em>
            </h2>
            <p className="mt-3 text-sm text-(--ink-2) sm:text-base">
              Filter by engineering category and click any technology to inspect where it is
              applied across my projects and internship.
            </p>
          </div>

          {/* Spoken languages clarity badge */}
          <div className="v2-card flex items-center gap-3 px-4 py-3">
            <Layers className="h-4 w-4 text-(--accent)" />
            <div className="text-xs">
              <span className="font-bold uppercase tracking-wider text-(--ink-3)">
                Spoken Languages:{" "}
              </span>
              <span className="font-extrabold text-(--ink)">
                {SPOKEN_LANGUAGES.map((l) => l.name).join(" · ")}
              </span>
            </div>
          </div>
        </div>

        {/* Category Filter Pills */}
        <div
          data-skill-reveal
          className="mt-8 flex flex-wrap gap-2"
          role="tablist"
          aria-label="Filter skills by category"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeCategory === "All"}
            onClick={() => setActiveCategory("All")}
            className={`min-h-[44px] rounded-full px-4 py-2 text-xs font-bold transition-all ${
              activeCategory === "All"
                ? "bg-(--ink) text-(--bg) shadow-sm"
                : "border border-(--line) bg-(--card) text-(--ink-2) hover:border-(--accent)"
            }`}
          >
            All ({TOOLS.length})
          </button>
          {SKILL_CATEGORIES.map((cat) => {
            const Icon = CATEGORY_ICONS[cat];
            const isSelected = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => {
                  setActiveCategory(cat);
                  const first = TOOLS.find((t) => t.category === cat);
                  if (first) setSelectedSkill(first);
                }}
                className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-bold transition-all ${
                  isSelected
                    ? "bg-(--accent-dark) text-white shadow-sm"
                    : "border border-(--line) bg-(--card) text-(--ink-2) hover:border-(--accent)"
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{cat}</span>
              </button>
            );
          })}
        </div>

        {/* Layout: Interactive Skill Cards + Selected Skill Usage Panel */}
        <div data-skill-reveal className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:col-span-8">
            {filteredTools.map((tool) => {
              const Icon = CATEGORY_ICONS[tool.category];
              const brandLogo = <SkillBrandIcon name={tool.name} className="h-5 w-5" />;
              const hasBrandLogo =
                [
                  "Java",
                  "Python",
                  "React.js",
                  "CSS3",
                  "Node.js",
                  "Express.js",
                  "FastAPI",
                  "JWT",
                  "MySQL",
                  "Supabase",
                  "GitHub",
                  "Postman",
                  "Docker",
                  "VS Code",
                  "IntelliJ IDEA",
                  "GitHub Copilot",
                  "Cursor",
                ].includes(tool.name);
              const isSelected = selectedSkill?.name === tool.name;
              return (
                <button
                  key={tool.name}
                  type="button"
                  onClick={() => setSelectedSkill(tool)}
                  className={`group flex flex-col justify-between rounded-2xl border p-4 text-left transition-all duration-200 hover:-translate-y-0.5 ${
                    isSelected
                      ? "border-(--accent) bg-(--accent-tint) shadow-md"
                      : "border-(--line) bg-(--card) hover:border-(--accent)"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-(--line) bg-(--bg-secondary) text-xs font-black text-(--ink)"
                    >
                      {hasBrandLogo ? (
                        brandLogo
                      ) : (
                        <>
                          <span
                            aria-hidden="true"
                            className="mr-1 h-2 w-2 rounded-full"
                            style={{ backgroundColor: tool.color }}
                          />
                          {tool.mono}
                        </>
                      )}
                    </span>
                    <Icon className="h-3.5 w-3.5 text-(--ink-3) transition-colors group-hover:text-(--accent)" />
                  </div>
                  <div className="mt-3">
                    <p className="text-sm font-extrabold text-(--ink)">{tool.name}</p>
                    <p className="mt-0.5 text-[11px] font-semibold text-(--ink-3)">
                      {tool.usedIn?.length
                        ? `Used in ${tool.usedIn.join(", ")}`
                        : tool.category}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Verified Usage Inspector */}
          <aside className="lg:col-span-4">
            <div className="v2-card sticky top-28 p-6">
              {selectedSkill ? (
                <>
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-(--line) bg-(--bg-secondary) text-sm font-black text-(--ink)"
                    >
                      <SkillBrandIcon name={selectedSkill.name} className="h-6 w-6" />
                      {![
                        "Java",
                        "Python",
                        "React.js",
                        "CSS3",
                        "Node.js",
                        "Express.js",
                        "FastAPI",
                        "JWT",
                        "MySQL",
                        "Supabase",
                        "GitHub",
                        "Postman",
                        "Docker",
                        "VS Code",
                        "IntelliJ IDEA",
                        "GitHub Copilot",
                        "Cursor",
                      ].includes(selectedSkill.name) && (
                        <>
                          <span
                            aria-hidden="true"
                            className="mr-1 h-2.5 w-2.5 rounded-full"
                            style={{ backgroundColor: selectedSkill.color }}
                          />
                          {selectedSkill.mono}
                        </>
                      )}
                    </span>
                    <span className="rounded-full border border-(--line) bg-(--bg) px-3 py-1 text-[11px] font-bold text-(--ink-2)">
                      {selectedSkill.category}
                    </span>
                  </div>

                  <h3 className="mt-4 text-2xl font-black tracking-tight text-(--ink)">
                    {selectedSkill.name}
                  </h3>
                  {selectedSkill.summary && (
                    <p className="mt-2 text-sm leading-relaxed text-(--ink-2)">
                      {selectedSkill.summary}
                    </p>
                  )}

                  <div className="mt-6 border-t border-(--line) pt-5">
                    <p className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.15em] text-(--ink-3)">
                      <Sparkles className="h-3.5 w-3.5 text-(--accent)" />
                      <span>Verified Usage</span>
                    </p>

                    {selectedSkill.usedIn && selectedSkill.usedIn.length > 0 ? (
                      <div className="mt-3 flex flex-wrap gap-2">
                        {selectedSkill.usedIn.map((refName) => {
                          const href = PROJECT_SLUGS[refName];
                          return href ? (
                            <Link
                              key={refName}
                              href={href}
                              className="inline-flex items-center gap-1.5 rounded-full bg-(--accent-dark) px-3.5 py-1.5 text-xs font-bold text-white transition-opacity hover:opacity-90"
                            >
                              <span>{refName} Case Study</span>
                              <span aria-hidden="true">→</span>
                            </Link>
                          ) : (
                            <a
                              key={refName}
                              href="#timeline"
                              className="inline-flex items-center gap-1.5 rounded-full border border-(--line) bg-(--bg) px-3.5 py-1.5 text-xs font-bold text-(--ink) hover:border-(--accent)"
                            >
                              {refName} Internship
                            </a>
                          );
                        })}
                      </div>
                    ) : (
                      <p className="mt-2 text-xs font-medium text-(--ink-3)">
                        Core competency listed in verified resume under{" "}
                        <strong className="text-(--ink)">
                          {selectedSkill.category}
                        </strong>
                        .
                      </p>
                    )}
                  </div>
                </>
              ) : null}
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
