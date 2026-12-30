"use client";

import { useEffect, useRef } from "react";
import { Compass, Cpu, Languages, Sparkles } from "lucide-react";
import { observeSectionReveal } from "@/lib/gsap";
import VelocityMarquee from "@/components/ui/VelocityMarquee";
import Button from "@/components/ui/Button";
import { SPOKEN_LANGUAGES } from "@/content/stack";

const MARQUEE_ROWS = [
  {
    items: ["React.js", "Python", "Node.js", "FastAPI", "Java", "SQL"],
    velocity: 34,
  },
  {
    items: ["RAG", "LLMs", "NLP", "REST APIs", "JWT", "Docker", "Supabase"],
    velocity: -28,
    outline: true,
  },
];

const ENGINEERING_PILLARS = [
  {
    step: "01",
    title: "Frontend Architecture",
    detail: "Accessible React.js and Next.js interfaces with responsive Bento layouts and fluid interaction.",
  },
  {
    step: "02",
    title: "Applied AI & RAG Pipelines",
    detail: "Document chunking, semantic retrieval, entity extraction, and multilingual NLP using FastAPI.",
  },
  {
    step: "03",
    title: "API & QA Discipline",
    detail: "JWT security, REST API integration, structured debugging, and collaborative code reviews.",
  },
];

export default function About() {
  const root = useRef<HTMLElement>(null);

  useEffect(
    () =>
      observeSectionReveal(root.current, "[data-bento-card]", {
        x: -24,
        autoAlpha: 0,
        duration: 0.7,
        stagger: 0.08,
      }),
    []
  );

  return (
    <section id="about" ref={root} className="relative z-5">
      <VelocityMarquee rows={MARQUEE_ROWS} />

      <div className="mx-auto max-w-[1280px] px-5 py-20 sm:px-8 lg:py-24">
        {/* Header */}
        <div className="mb-10 max-w-3xl">
          <p className="inline-flex items-center gap-3 text-xs font-extrabold uppercase tracking-[0.2em] text-(--ink-3)">
            <span className="text-(--accent-text)">01</span>
            About &amp; Approach
          </p>
          <h2 className="mt-3 text-3xl font-black tracking-tight text-(--ink) sm:text-5xl">
            From React interfaces to Python{" "}
            <em className="font-serif font-normal italic text-(--accent)">
              AI backends.
            </em>
          </h2>
        </div>

        {/* Modern Bento Grid (zero duplication of Timeline / Achievements metrics) */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Summary Card */}
          <article data-bento-card className="v2-card flex flex-col justify-between p-7 lg:col-span-7">
            <div>
              <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.16em] text-(--accent-text)">
                <Sparkles className="h-4 w-4" />
                <span>Engineering Profile</span>
              </div>
              <p className="mt-4 text-base leading-relaxed text-(--ink-2) sm:text-lg">
                Full-stack developer focused on pairing responsive{" "}
                <strong className="font-bold text-(--ink)">React.js and Next.js</strong>{" "}
                interfaces with reliable{" "}
                <strong className="font-bold text-(--ink)">FastAPI and Node.js</strong>{" "}
                services. Experienced in shipping legal document analysis workflows,
                NLP-powered resume diagnostics, and production web components tested end
                to end across REST APIs and UI breakpoints.
              </p>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button href="#work" variant="dark" size="sm" arrow>
                Explore Featured Work
              </Button>
              <Button href="#timeline" variant="ghost" size="sm">
                View Career Timeline
              </Button>
            </div>
          </article>

          {/* Engineering Pillars Card */}
          <article data-bento-card className="v2-card p-7 lg:col-span-5">
            <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.16em] text-(--accent-text)">
              <Cpu className="h-4 w-4" />
              <span>How I Build</span>
            </div>
            <div className="mt-4 space-y-3">
              {ENGINEERING_PILLARS.map((pillar) => (
                <div
                  key={pillar.step}
                  className="rounded-2xl border border-(--line) bg-(--bg) p-4"
                >
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[11px] font-extrabold text-(--accent-text)">
                      {pillar.step}
                    </span>
                    <h3 className="text-sm font-extrabold text-(--ink)">
                      {pillar.title}
                    </h3>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-(--ink-2)">
                    {pillar.detail}
                  </p>
                </div>
              ))}
            </div>
          </article>

          {/* Availability & Domain Focus */}
          <article data-bento-card className="v2-card flex flex-col justify-between p-7 lg:col-span-7">
            <div>
              <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.16em] text-(--accent-text)">
                <Compass className="h-4 w-4" />
                <span>Collaboration &amp; Focus</span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-(--ink-2) sm:text-base">
                Currently pursuing my B.E. in Computer Science and Engineering while
                building applied AI tools and collaborating in agile engineering teams.
                Available for software engineering internships, full-stack projects, and
                hackathon collaborations.
              </p>
            </div>
            <div className="mt-5 flex flex-wrap gap-2 text-xs font-bold text-(--ink-2)">
              <a
                href="#certifications"
                className="rounded-full border border-(--line) bg-(--bg) px-3.5 py-1.5 hover:border-(--accent) hover:text-(--accent-text) transition-colors"
              >
                Hackathons &amp; Certifications →
              </a>
              <a
                href="#github"
                className="rounded-full border border-(--line) bg-(--bg) px-3.5 py-1.5 hover:border-(--accent) hover:text-(--accent-text) transition-colors"
              >
                GitHub Activity →
              </a>
            </div>
          </article>

          {/* Spoken Languages Card */}
          <article data-bento-card className="v2-card p-7 lg:col-span-5">
            <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.16em] text-(--accent-text)">
              <Languages className="h-4 w-4" />
              <span>Spoken Languages</span>
            </div>
            <p className="mt-2 text-sm text-(--ink-2)">
              Communication languages (distinct from programming languages):
            </p>
            <div className="mt-4 grid grid-cols-2 gap-3">
              {SPOKEN_LANGUAGES.map((lang) => (
                <div
                  key={lang.name}
                  className="rounded-2xl border border-(--line) bg-(--bg) p-4"
                >
                  <p className="text-lg font-black text-(--ink)">{lang.name}</p>
                  <p className="mt-0.5 text-xs font-medium text-(--ink-3)">{lang.note}</p>
                </div>
              ))}
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
