"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Eye, ExternalLink, Layers } from "lucide-react";
import { GitHubIcon } from "@/components/ui/BrandIcons";
import { observeSectionReveal } from "@/lib/gsap";
import { PROJECTS } from "@/content/projects";
import { useLang, L } from "@/lib/i18n";
import { usePortfolioModals } from "@/components/ui/PortfolioModalsContext";

export default function Work() {
  const root = useRef<HTMLElement>(null);
  const { lang } = useLang();
  const { openProjectPreview } = usePortfolioModals();

  useEffect(
    () =>
      observeSectionReveal(root.current, "[data-project-card]", {
        y: 26,
        autoAlpha: 0,
        duration: 0.7,
        stagger: 0.12,
      }),
    []
  );

  return (
    <section
      id="work"
      ref={root}
      className="cv-section relative z-6 overflow-x-clip py-20 sm:py-28 px-5 sm:px-8 max-w-[1280px] mx-auto"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div>
          <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-(--accent)">
            Featured Projects
          </p>
          <h2 className="mt-3 text-3xl sm:text-5xl font-black tracking-tight leading-[1.02]">
            Engineered{" "}
            <em className="font-serif italic font-normal text-(--accent)">
              AI &amp; Full-Stack
            </em>{" "}
            systems.
          </h2>
        </div>
        <p className="max-w-md text-sm sm:text-base text-(--ink-2) leading-relaxed">
          Two end-to-end applications built around legal document analysis, RAG pipelines, NLP
          resume intelligence, and RESTful backend architecture.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-2">
        {PROJECTS.map((project, idx) => {
          const isLexiAI = Boolean(project.cover?.src);
          return (
            <article
              key={project.slug}
              data-project-card
              className="v2-card group flex flex-col overflow-hidden"
            >
              {/* Browser Frame Mockup Header */}
              <div className="flex items-center justify-between gap-3 border-b border-(--line) bg-(--bg-secondary) px-4 py-3 text-xs text-(--ink-3)">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-red-400/75" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/75" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/75" />
                </div>
                <span className="truncate font-mono text-[11px] text-(--ink-2)">
                  {project.site ? project.site.url : project.repo ?? project.repoNote ?? project.title}
                </span>
                <span className="shrink-0 rounded-full bg-(--accent-tint) px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-(--preview-text)">
                  0{idx + 1}
                </span>
              </div>

              {/* Authentic Preview / Interactive Architectural Preview */}
              <div
                className={`relative w-full overflow-hidden border-b border-(--line) bg-(--bg) ${
                  isLexiAI ? "aspect-16/10" : "min-h-[250px] sm:aspect-16/10"
                }`}
              >
                {isLexiAI && project.cover?.src ? (
                  <Image
                    src={project.cover.src}
                    alt={`${project.title} live web interface screenshot`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 600px"
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col justify-between gap-4 bg-linear-to-br from-[#c2410c] via-[#ea580c] to-[#171717] p-5 sm:p-7 text-white">
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-full border border-white/25 bg-black/20 px-3 py-1 text-[10px] font-bold uppercase tracking-widest">
                        Python · NLP · REST APIs
                      </span>
                      <Layers className="h-5 w-5 shrink-0 text-orange-200" />
                    </div>
                    <div>
                      <p className="text-2xl sm:text-4xl font-black tracking-tight">AI Monk</p>
                      <p className="mt-1.5 text-xs sm:text-sm text-orange-100/90 max-w-md">
                        Mock Interview Practice &amp; Automated Resume Keyword Gap Analysis
                      </p>
                    </div>
                    <div className="grid grid-cols-1 min-[420px]:grid-cols-3 gap-2 sm:gap-2.5 text-[11px]">
                      <div className="rounded-xl border border-white/15 bg-black/25 p-2.5">
                        <span className="block font-bold text-orange-200">NLP Parser</span>
                        <span className="text-white/80">Entity extraction</span>
                      </div>
                      <div className="rounded-xl border border-white/15 bg-black/25 p-2.5">
                        <span className="block font-bold text-orange-200">Skill Scan</span>
                        <span className="text-white/80">Tech taxonomy</span>
                      </div>
                      <div className="rounded-xl border border-white/15 bg-black/25 p-2.5">
                        <span className="block font-bold text-orange-200">Gap Report</span>
                        <span className="text-white/80">Missing keywords</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Dedicated Interactive Preview Toolbar — never covers mockup visuals */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-(--line) bg-(--bg-secondary) px-4 py-2.5 text-xs">
                <span className="font-semibold text-(--ink-3)">
                  {isLexiAI
                    ? "Live web preview & architecture walkthrough"
                    : "NLP resume parser & interview readiness flow"}
                </span>
                <button
                  type="button"
                  onClick={() => openProjectPreview(project)}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full bg-(--accent-dark) px-3.5 py-1.5 text-xs font-bold text-white hover:bg-[#9a3412] transition-colors"
                >
                  <Eye className="h-3.5 w-3.5" />
                  Interactive Preview
                </button>
              </div>

              {/* Project Body */}
              <div className="flex flex-1 flex-col p-6 sm:p-7">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-(--accent)">
                    {project.year}
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-(--line) bg-(--bg) px-2.5 py-0.5 text-[11px] font-semibold text-(--ink-2)"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <h3 className="mt-3 text-2xl font-black tracking-tight text-(--ink)">
                  {L(lang, project, "title")}
                </h3>
                <p className="mt-2 text-sm sm:text-[15px] leading-relaxed text-(--ink-2)">
                  {L(lang, project, "contribution")}
                </p>

                <div className="mt-4 rounded-xl border border-(--line) bg-(--bg) p-4">
                  <p className="text-[10.5px] font-extrabold uppercase tracking-[0.16em] text-(--ink-3)">
                    Problem &amp; Solution Highlights
                  </p>
                  <ul className="mt-2 space-y-1.5 text-xs sm:text-sm text-(--ink-2)">
                    {project.study.features.slice(0, 4).map((feat) => (
                      <li key={feat} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-(--accent)" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Actions Footer */}
                <div className="mt-6 pt-4 border-t border-(--line) flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2.5">
                    {project.site && (
                      <a
                        href={project.site.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-(--accent-dark) px-4 py-2 text-xs font-bold text-white hover:bg-[#9a3412] transition-colors"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        {project.site.label}
                      </a>
                    )}
                    {project.repo ? (
                      <a
                        href={project.repo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-(--line) bg-(--bg) px-4 py-2 text-xs font-bold text-(--ink) hover:border-(--accent) transition-colors"
                      >
                        <GitHubIcon className="h-3.5 w-3.5" />
                        GitHub
                      </a>
                    ) : project.repoNote ? (
                      <span className="inline-flex min-h-[44px] items-center rounded-full border border-(--line) bg-(--bg) px-4 py-2 text-xs font-semibold text-(--ink-2)">
                        {project.repoNote}
                      </span>
                    ) : null}
                  </div>

                  <Link
                    href={`/work/${project.slug}`}
                    className="inline-flex items-center gap-1 text-xs font-extrabold uppercase tracking-wider text-(--accent) hover:underline"
                  >
                    Case Study
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
