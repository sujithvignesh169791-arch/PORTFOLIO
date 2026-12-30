"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { X, ExternalLink, ArrowUpRight, Layers, ShieldAlert, Sparkles } from "lucide-react";
import { GitHubIcon } from "@/components/ui/BrandIcons";
import { usePortfolioModals } from "@/components/ui/PortfolioModalsContext";
import { useLang, L } from "@/lib/i18n";
import { getLenis } from "@/lib/lenis";

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])';

export default function ProjectPreviewModal() {
  const { previewProject, closeProjectPreview } = usePortfolioModals();
  const { lang } = useLang();
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const isOpen = previewProject !== null;

  useEffect(() => {
    if (!isOpen) return;

    const previousFocused =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;

    const lenis = getLenis();
    lenis?.stop();

    const focusTimer = window.requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        closeProjectPreview();
        return;
      }

      if (e.key !== "Tab") return;
      const dialog = dialogRef.current;
      if (!dialog) return;

      const focusable = Array.from(
        dialog.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
      ).filter((el) => el.offsetParent !== null || el === document.activeElement);

      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.cancelAnimationFrame(focusTimer);
      window.removeEventListener("keydown", onKeyDown);
      lenis?.start();
      previousFocused?.focus();
    };
  }, [isOpen, closeProjectPreview]);

  if (!previewProject) return null;

  const study = previewProject.study;
  const tags = previewProject.tags ?? [];
  const features = study?.features ?? [];
  const architecture = study?.architecture ?? [];
  const challenges = study?.challenges ?? [];
  const previewUrl =
    previewProject.site?.url ??
    previewProject.repo ??
    previewProject.repoNote ??
    previewProject.title;
  const coverSrc = previewProject.cover?.src;

  return (
    <div
      className="fixed inset-0 z-100 flex items-center justify-center bg-black/65 backdrop-blur-md p-3 sm:p-6"
      role="presentation"
      onClick={closeProjectPreview}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-preview-title"
        aria-describedby="project-preview-summary"
        data-lenis-prevent
        className="relative flex w-full max-w-4xl max-h-[90svh] flex-col overflow-hidden rounded-[26px] border border-(--line) bg-(--card) text-(--ink) shadow-(--shadow-lg)"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Fixed Header */}
        <div className="flex shrink-0 items-start justify-between gap-4 border-b border-(--line) bg-(--card) px-5 py-4 sm:px-8 sm:py-5">
          <div className="min-w-0">
            <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-(--accent)">
              {previewProject.year} · Project Preview
            </p>
            <h2
              id="project-preview-title"
              className="mt-1 text-xl sm:text-3xl font-black tracking-tight"
            >
              {L(lang, previewProject, "title")}
            </h2>
            <p
              id="project-preview-summary"
              className="mt-1 text-xs sm:text-sm text-(--ink-2) max-w-2xl"
            >
              {L(lang, previewProject, "oneLiner")}
            </p>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={closeProjectPreview}
            aria-label="Close project preview"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-(--line) bg-(--bg) text-(--ink) hover:border-(--accent) hover:text-(--accent) transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto overscroll-contain p-5 sm:p-8">
          {/* Browser-style preview frame */}
          <div className="overflow-hidden rounded-2xl border border-(--line) bg-(--bg)">
            <div className="flex items-center justify-between gap-3 border-b border-(--line) bg-(--bg-secondary) px-4 py-2.5 text-xs text-(--ink-3)">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-red-400/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
              </div>
              <span className="truncate font-mono text-[11px]">{previewUrl}</span>
              <span className="shrink-0 text-[10px] font-bold uppercase tracking-wider text-(--accent)">
                {coverSrc ? "Live Capture" : "Architecture Preview"}
              </span>
            </div>

            {coverSrc ? (
              <div className="relative aspect-video w-full bg-[#111]">
                <Image
                  src={coverSrc}
                  alt={`${previewProject.coverLabel || previewProject.title} interface screenshot`}
                  fill
                  sizes="(max-width: 900px) 100vw, 840px"
                  className="object-cover object-top"
                />
              </div>
            ) : (
              <div className="p-6 sm:p-8 bg-linear-to-br from-[#c2410c] via-[#ea580c] to-[#171717] text-white">
                <div className="grid gap-4 sm:grid-cols-3">
                  <div className="rounded-xl bg-black/25 p-4 backdrop-blur-sm border border-white/15">
                    <p className="text-[10px] font-bold uppercase tracking-widest text-orange-200">
                      Module 01
                    </p>
                    <p className="mt-1 font-bold text-sm">NLP Resume Parser</p>
                    <p className="mt-1 text-xs text-white/80">
                      Extracts candidate profile, education, and structured experience from resumes.
                    </p>
                  </div>
                  <div className="rounded-xl bg-black/25 p-4 backdrop-blur-sm border border-white/15">
                    <p className="text-[10px] font-bold uppercase tracking-widest text-orange-200">
                      Module 02
                    </p>
                    <p className="mt-1 font-bold text-sm">Skill &amp; Gap Detector</p>
                    <p className="mt-1 text-xs text-white/80">
                      Identifies technical skills and surfaces missing keywords cleanly.
                    </p>
                  </div>
                  <div className="rounded-xl bg-black/25 p-4 backdrop-blur-sm border border-white/15">
                    <p className="text-[10px] font-bold uppercase tracking-widest text-orange-200">
                      Module 03
                    </p>
                    <p className="mt-1 font-bold text-sm">Mock Interview Prep</p>
                    <p className="mt-1 text-xs text-white/80">
                      Aligns interview preparation directly with REST API resume insights.
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Tags */}
          {tags.length > 0 && (
            <div className="mt-5 flex flex-wrap gap-2">
              {tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-(--line) bg-(--accent-tint) px-3 py-1 text-xs font-bold text-(--preview-text)"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}

          {/* Problem & Solution */}
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-(--line) bg-(--bg) p-5">
              <h3 className="text-xs font-extrabold uppercase tracking-[0.16em] text-(--ink-3)">
                Problem Statement
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-(--ink) font-medium">
                {study.problem}
              </p>
            </div>
            <div className="rounded-2xl border border-(--line) bg-(--bg) p-5">
              <h3 className="text-xs font-extrabold uppercase tracking-[0.16em] text-(--accent)">
                Proposed Solution
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-(--ink-2)">
                {study.solution}
              </p>
            </div>
          </div>

          {/* Features & Architecture */}
          {(features.length > 0 || architecture.length > 0) && (
            <div className="mt-5 grid gap-4 md:grid-cols-2">
              {features.length > 0 && (
                <div className="rounded-2xl border border-(--line) bg-(--bg) p-5">
                  <h3 className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.16em] text-(--ink-3)">
                    <Sparkles className="h-3.5 w-3.5 text-(--accent)" />
                    Core Features
                  </h3>
                  <ul className="mt-3 space-y-2 text-sm text-(--ink-2)">
                    {features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-(--accent)" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {architecture.length > 0 && (
                <div className="rounded-2xl border border-(--line) bg-(--bg) p-5">
                  <h3 className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.16em] text-(--ink-3)">
                    <Layers className="h-3.5 w-3.5 text-(--accent)" />
                    Technical Architecture
                  </h3>
                  <div className="mt-3 space-y-3">
                    {architecture.map((arch) => (
                      <div key={arch.layer}>
                        <p className="text-xs font-bold text-(--ink)">{arch.layer}</p>
                        <p className="text-xs leading-relaxed text-(--ink-3)">{arch.detail}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Challenges */}
          {challenges.length > 0 && (
            <div className="mt-5 rounded-2xl border border-(--line) bg-(--bg) p-5">
              <h3 className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.16em] text-(--ink-3)">
                <ShieldAlert className="h-3.5 w-3.5 text-(--accent)" />
                Challenges &amp; Engineering Resolutions
              </h3>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                {challenges.map((c) => (
                  <div
                    key={c.challenge}
                    className="rounded-xl border border-(--line) bg-(--card) p-3.5"
                  >
                    <p className="text-xs font-bold text-(--ink)">{c.challenge}</p>
                    <p className="mt-1 text-xs text-(--ink-2)">{c.resolution}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Fixed Actions Footer */}
        <div className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-t border-(--line) bg-(--card) px-5 py-4 sm:px-8">
          <div className="flex flex-wrap items-center gap-3">
            {previewProject.site?.url && (
              <a
                href={previewProject.site.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 rounded-full bg-(--accent-dark) px-5 py-2.5 text-xs font-bold text-white shadow-sm hover:bg-[#9a3412] transition-colors"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                {previewProject.site.label}
              </a>
            )}
            {previewProject.repo ? (
              <a
                href={previewProject.repo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-(--line) bg-(--bg) px-5 py-2.5 text-xs font-bold text-(--ink) hover:border-(--accent) transition-colors"
              >
                <GitHubIcon className="h-3.5 w-3.5" />
                View Source on GitHub
              </a>
            ) : previewProject.repoNote ? (
              <span className="inline-flex min-h-11 items-center rounded-full border border-(--line) bg-(--bg) px-5 py-2.5 text-xs font-semibold text-(--ink-2)">
                {previewProject.repoNote}
              </span>
            ) : null}
          </div>
          <Link
            href={`/work/${previewProject.slug}`}
            onClick={closeProjectPreview}
            className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-(--accent) hover:underline"
          >
            Full Case Study
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
