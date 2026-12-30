"use client";

import { useState } from "react";
import { X, Download, ExternalLink, FileText, Smartphone } from "lucide-react";
import { usePortfolioModals } from "@/components/ui/PortfolioModalsContext";
import { PERSON } from "@/lib/site";

export default function ResumeModal() {
  const { resumeOpen, closeResume } = usePortfolioModals();
  const [viewMode, setViewMode] = useState<"pdf" | "reader">("pdf");

  if (!resumeOpen) return null;

  return (
    <div
      className="fixed inset-0 z-105 flex items-center justify-center bg-black/65 backdrop-blur-md p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      onClick={closeResume}
    >
      <div
        className="flex h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-[26px] border border-(--line) bg-(--card) text-(--ink) shadow-(--shadow-lg)"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-(--line) bg-(--bg-secondary) px-5 py-4">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-(--accent-tint) text-(--accent)">
              <FileText className="h-5 w-5" />
            </span>
            <div>
              <h2 id="resume-modal-title" className="text-base sm:text-lg font-black">
                {PERSON.name} — Public Resume
              </h2>
              <p className="text-xs text-(--ink-3)">
                Full Stack Developer · Public copy (phone number redacted)
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex rounded-full border border-(--line) bg-(--card) p-0.5 text-xs font-bold">
              <button
                type="button"
                onClick={() => setViewMode("pdf")}
                className={`rounded-full px-3 py-1.5 transition-colors ${
                  viewMode === "pdf"
                    ? "bg-(--accent) text-white"
                    : "text-(--ink-2) hover:text-(--ink)"
                }`}
              >
                PDF Viewer
              </button>
              <button
                type="button"
                onClick={() => setViewMode("reader")}
                className={`inline-flex items-center gap-1 rounded-full px-3 py-1.5 transition-colors ${
                  viewMode === "reader"
                    ? "bg-(--accent) text-white"
                    : "text-(--ink-2) hover:text-(--ink)"
                }`}
              >
                <Smartphone className="h-3 w-3" />
                Mobile Reader
              </button>
            </div>

            <a
              href="/resume.pdf"
              download="Sujithkumar_P_Resume.pdf"
              className="inline-flex items-center gap-1.5 rounded-full bg-(--accent) px-4 py-2 text-xs font-bold text-white hover:bg-(--accent-dark) transition-colors"
            >
              <Download className="h-3.5 w-3.5" />
              Download PDF
            </a>

            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-(--line) bg-(--card) px-3.5 py-2 text-xs font-bold text-(--ink) hover:border-(--accent)"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              New Tab
            </a>

            <button
              type="button"
              onClick={closeResume}
              aria-label="Close resume modal"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-(--line) bg-(--card) text-(--ink) hover:border-(--accent)"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Viewer Body */}
        <div className="flex-1 overflow-y-auto bg-(--bg)">
          {viewMode === "pdf" ? (
            <div className="h-full w-full flex flex-col">
              <iframe
                src="/resume.pdf#view=FitH"
                title="Sujithkumar P Resume PDF"
                className="h-full min-h-120 w-full border-0"
              />
              <div className="sm:hidden border-t border-(--line) bg-(--card) px-4 py-3 text-center text-xs text-(--ink-2)">
                Tip: Switch to <strong>Mobile Reader</strong> above or tap{" "}
                <strong>New Tab</strong> if your mobile browser downloads PDFs directly.
              </div>
            </div>
          ) : (
            <div className="mx-auto max-w-3xl p-6 sm:p-10 space-y-6 text-sm leading-relaxed text-(--ink-2)">
              <div className="border-b border-(--line) pb-5">
                <h3 className="text-2xl font-black text-(--ink)">{PERSON.name}</h3>
                <p className="font-bold text-(--accent)">{PERSON.jobTitle}</p>
                <p className="mt-1 text-xs text-(--ink-3)">
                  {PERSON.email} · github.com/sujithvignesh169791-arch · linkedin.com/in/sujith-kumar-a97241307
                </p>
              </div>

              <div>
                <h4 className="text-xs font-extrabold uppercase tracking-[0.16em] text-(--accent)">
                  Profile Summary
                </h4>
                <p className="mt-2">
                  Computer Science and Engineering undergraduate (Expected 2027) and Full Stack
                  Developer experienced in React.js, Node.js, FastAPI, REST APIs, and applied AI
                  systems using RAG, LLMs, and NLP.
                </p>
              </div>

              <div>
                <h4 className="text-xs font-extrabold uppercase tracking-[0.16em] text-(--accent)">
                  Experience
                </h4>
                <p className="mt-2 font-bold text-(--ink)">
                  Web Development Intern — ULektz (12 Feb 2025 – 22 Feb 2025 · 10 Days)
                </p>
                <ul className="mt-1.5 list-disc pl-5 space-y-1">
                  <li>Built responsive web components and integrated REST APIs.</li>
                  <li>Collaborated with senior developers and QA engineers to test and debug features.</li>
                  <li>Participated in Agile code reviews and coordinated changes via version control.</li>
                </ul>
              </div>

              <div>
                <h4 className="text-xs font-extrabold uppercase tracking-[0.16em] text-(--accent)">
                  Featured Projects
                </h4>
                <div className="mt-2 space-y-3">
                  <div>
                    <p className="font-bold text-(--ink)">
                      LEXIAI — React.js, FastAPI, RAG, JWT
                    </p>
                    <p>
                      Legal document analysis with summarization, risky clause flagging, legal entity
                      extraction, RAG Q&amp;A, case recommendations, multilingual support, and JWT report
                      export APIs.
                    </p>
                  </div>
                  <div>
                    <p className="font-bold text-(--ink)">AI Monk — Python, NLP, REST APIs</p>
                    <p>
                      Mock interview preparation and NLP-based resume analysis identifying candidate
                      details, technical skills, and missing keywords.
                    </p>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="text-xs font-extrabold uppercase tracking-[0.16em] text-(--accent)">
                  Education &amp; Certifications
                </h4>
                <ul className="mt-2 list-disc pl-5 space-y-1">
                  <li>B.E. Computer Science and Engineering — IFET College of Engineering, Villupuram (Expected 2027 · CGPA 7.7/10)</li>
                  <li>Higher Secondary — 79%</li>
                  <li>Web Development Internship Certificate (ULektz, Feb 2025) · Advanced AI Tools &amp; Technologies</li>
                  <li>Multiple hackathons participated with Top 10 finishes</li>
                </ul>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
