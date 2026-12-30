"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { Award, Download, Trophy, Eye, X, ShieldCheck, FileBadge2, ExternalLink } from "lucide-react";
import { observeSectionReveal } from "@/lib/gsap";
import { CERTS, type Cert } from "@/content/certifications";
import { HACKATHON_ACHIEVEMENT } from "@/content/achievements";
import { usePortfolioModals } from "@/components/ui/PortfolioModalsContext";
import { PERSON } from "@/lib/site";

export default function AchievementsSection() {
  const root = useRef<HTMLElement>(null);
  const [activeCert, setActiveCert] = useState<Cert | null>(null);
  const { openResume } = usePortfolioModals();

  useEffect(
    () =>
      observeSectionReveal(root.current, "[data-achieve-card]", {
        y: 24,
        autoAlpha: 0,
        duration: 0.7,
        stagger: 0.1,
      }),
    []
  );

  useEffect(() => {
    if (!activeCert) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveCert(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeCert]);

  return (
    <section
      id="certifications"
      ref={root}
      className="cv-section relative overflow-x-clip py-20 sm:py-28 px-5 sm:px-8 max-w-7xl mx-auto"
    >
      <div className="mb-12 max-w-2xl">
        <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-(--accent)">
          Achievements &amp; Certifications
        </p>
        <h2 className="mt-3 text-3xl sm:text-5xl font-black tracking-tight leading-[1.03]">
          Recognitions &amp;{" "}
          <em className="font-serif italic font-normal text-(--accent)">
            verified milestones.
          </em>
        </h2>
      </div>

      {/* Hackathon Featured Card */}
      <div
        data-achieve-card
        className="v2-card mb-8 p-6 sm:p-8 bg-linear-to-br from-(--card) via-(--card) to-(--accent-tint)"
      >
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-(--line) bg-(--accent-tint) px-3.5 py-1 text-xs font-bold text-(--preview-text)">
              <Trophy className="h-3.5 w-3.5" />
              {HACKATHON_ACHIEVEMENT.badge}
            </div>
            <h3 className="mt-4 text-2xl sm:text-3xl font-black tracking-tight text-(--ink)">
              {HACKATHON_ACHIEVEMENT.title}
            </h3>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-(--ink-2)">
              {HACKATHON_ACHIEVEMENT.summary}
            </p>
          </div>
          <div className="grid gap-2.5 sm:grid-cols-3 lg:grid-cols-1 lg:w-80 shrink-0">
            {HACKATHON_ACHIEVEMENT.highlights.map((h) => (
              <div
                key={h}
                className="rounded-xl border border-(--line) bg-(--bg) px-4 py-3 text-xs font-semibold text-(--ink-2) flex items-start gap-2.5"
              >
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-(--accent)" />
                <span>{h}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Certifications Bento Grid */}
      <div className="grid gap-6 md:grid-cols-2">
        {CERTS.map((cert) => (
          <article key={cert.no} data-achieve-card className="v2-card p-6 sm:p-8 flex flex-col">
            <div className="flex items-start justify-between gap-4">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-(--accent-tint) text-(--accent)">
                <Award className="h-5 w-5" />
              </span>
              <div className="flex items-center gap-2">
                {cert.year && (
                  <span className="rounded-full border border-(--line) bg-(--bg) px-3 py-1 text-xs font-bold text-(--ink-2)">
                    {cert.year}
                  </span>
                )}
                <span className="text-xs font-black tracking-widest text-(--ink-3)">
                  #{cert.no}
                </span>
              </div>
            </div>

            {cert.issuer && (
              <p className="mt-4 text-xs font-extrabold uppercase tracking-[0.16em] text-(--accent)">
                Issued by {cert.issuer}
              </p>
            )}
            <h3 className="mt-2 text-xl sm:text-2xl font-black tracking-tight text-(--ink)">
              {cert.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-(--ink-2) flex-1">
              {cert.summary}
            </p>

            {/* Skills tags */}
            <div className="mt-5 flex flex-wrap gap-2">
              {cert.skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full border border-(--line) bg-(--bg) px-3 py-1 text-xs font-semibold text-(--ink-2)"
                >
                  {skill}
                </span>
              ))}
            </div>

            {/* Credential ID intentionally hidden when null/unavailable */}
            {cert.credentialId && (
              <p className="mt-4 text-xs font-mono text-(--ink-3)">
                Credential ID: {cert.credentialId}
              </p>
            )}

            {cert.imageSrc && (
              <button
                type="button"
                onClick={() => setActiveCert(cert)}
                aria-label={`Preview ${cert.title}`}
                className="mt-4 group relative aspect-16/10 w-full overflow-hidden rounded-2xl border border-(--line) bg-(--bg)"
              >
                <Image
                  src={cert.imageSrc}
                  alt={`${cert.title} — ${cert.issuer ?? PERSON.name}`}
                  fill
                  sizes="(max-width: 768px) 100vw, 560px"
                  className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                />
              </button>
            )}

            <div className="mt-6 pt-4 border-t border-(--line) flex flex-wrap items-center justify-between gap-3">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-(--ink-3)">
                <ShieldCheck className="h-4 w-4 text-(--accent)" />
                {cert.imageSrc ? "Certificate scan attached" : "Listed in verified resume"}
              </span>
              <div className="flex flex-wrap items-center gap-2">
                {cert.imageSrc && (
                  <a
                    href={cert.imageSrc}
                    download={cert.downloadName ?? "certificate.jpeg"}
                    className="inline-flex min-h-9.5 items-center gap-1.5 rounded-full border border-(--line) bg-(--bg) px-3.5 py-2 text-xs font-bold text-(--ink) hover:border-(--accent) hover:text-(--accent) transition-colors"
                  >
                    <Download className="h-3.5 w-3.5" />
                    Download
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => setActiveCert(cert)}
                  className="inline-flex min-h-9.5 items-center gap-1.5 rounded-full border border-(--line) bg-(--bg) px-4 py-2 text-xs font-bold text-(--ink) hover:border-(--accent) hover:text-(--accent) transition-colors"
                >
                  <Eye className="h-3.5 w-3.5" />
                  Preview Certificate
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Certificate Preview Modal rendered into document.body so content-visibility containment never clips fixed backdrop */}
      {activeCert &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            className="fixed inset-0 z-105 flex items-center justify-center bg-black/65 backdrop-blur-md p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="cert-preview-title"
            onClick={() => setActiveCert(null)}
          >
            <div
              className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-[26px] border border-(--line) bg-(--card) p-6 sm:p-8 shadow-(--shadow-lg)"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-4 border-b border-(--line) pb-4">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-(--accent-tint) text-(--accent)">
                    <FileBadge2 className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-[10.5px] font-extrabold uppercase tracking-[0.18em] text-(--accent)">
                      Certificate Record
                    </p>
                    <h3 id="cert-preview-title" className="text-lg font-black text-(--ink)">
                      {activeCert.title}
                    </h3>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveCert(null)}
                  aria-label="Close certificate preview"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-(--line) text-(--ink) hover:border-(--accent)"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {activeCert.imageSrc ? (
                <div className="mt-5 overflow-hidden rounded-2xl border border-(--line) bg-(--bg)">
                  <Image
                    src={activeCert.imageSrc}
                    alt={`${activeCert.title} — ${activeCert.issuer ?? PERSON.name}`}
                    width={1131}
                    height={1600}
                    sizes="(max-width: 768px) 92vw, 620px"
                    className="mx-auto max-h-[58vh] w-auto object-contain"
                  />
                </div>
              ) : (
                /* Structured Credential Document Card (never fabricates IDs/issuers) */
                <div className="mt-5 rounded-2xl border-2 border-dashed border-(--accent)/40 bg-(--bg) p-6 text-center">
                  <p className="text-[11px] font-extrabold uppercase tracking-[0.22em] text-(--accent)">
                    Portfolio Verification Summary
                  </p>
                  <p className="mt-3 text-2xl font-black tracking-tight text-(--ink)">
                    {PERSON.name}
                  </p>
                  <p className="mt-2 text-base font-bold text-(--ink-2)">{activeCert.title}</p>
                  {activeCert.issuer && (
                    <p className="mt-1 text-sm text-(--ink-3)">
                      Organization: <strong className="text-(--ink)">{activeCert.issuer}</strong>
                    </p>
                  )}
                  {activeCert.year && (
                    <p className="mt-0.5 text-sm text-(--ink-3)">Period: {activeCert.year}</p>
                  )}
                  <p className="mt-4 text-xs leading-relaxed text-(--ink-2) max-w-md mx-auto">
                    {activeCert.summary}
                  </p>
                  <p className="mt-4 text-[11px] text-(--ink-3)">
                    External verification ID / uploaded image certificate scan has not been attached;
                    cross-check directly in the public resume record.
                  </p>
                </div>
              )}

              <div className="mt-5 flex flex-wrap items-center justify-end gap-3">
                {activeCert.imageSrc ? (
                  <>
                    <a
                      href={activeCert.imageSrc}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-(--line) px-4 py-2 text-xs font-bold text-(--ink) hover:border-(--accent)"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      Open Full Image
                    </a>
                    <a
                      href={activeCert.imageSrc}
                      download={activeCert.downloadName ?? "certificate.jpeg"}
                      className="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-(--accent-dark) px-5 py-2.5 text-xs font-bold text-white hover:bg-[#9a3412] transition-colors"
                    >
                      <Download className="h-3.5 w-3.5" />
                      Download Certificate
                    </a>
                  </>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      setActiveCert(null);
                      openResume();
                    }}
                    className="rounded-full bg-(--accent-dark) px-5 py-2.5 text-xs font-bold text-white hover:bg-[#9a3412] transition-colors"
                  >
                    Open Public Resume
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setActiveCert(null)}
                  className="rounded-full border border-(--line) px-5 py-2.5 text-xs font-bold text-(--ink)"
                >
                  Close
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}
