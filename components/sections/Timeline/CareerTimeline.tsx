"use client";

import { useEffect, useRef, useState } from "react";
import { Briefcase, CheckCircle2, ChevronDown, GraduationCap } from "lucide-react";
import { observeSectionReveal } from "@/lib/gsap";
import { ROLES } from "@/content/experience";
import { EDUCATION } from "@/content/achievements";

export default function CareerTimeline() {
  const root = useRef<HTMLElement>(null);
  const [expanded, setExpanded] = useState<string>("ulektz");

  useEffect(
    () =>
      observeSectionReveal(root.current, "[data-timeline-item]", {
        x: -28,
        autoAlpha: 0,
        duration: 0.72,
        stagger: 0.1,
      }),
    []
  );

  const role = ROLES[0];

  return (
    <section id="timeline" ref={root} className="cv-section relative z-5 py-20 lg:py-24">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="inline-flex items-center gap-3 text-xs font-extrabold uppercase tracking-[0.2em] text-(--ink-3)">
            <span className="text-(--accent-text)">04</span>
            Experience &amp; Education
          </p>
          <h2 className="mt-3 text-3xl font-black tracking-tight text-(--ink) sm:text-5xl">
            Interactive Career{" "}
            <em className="font-serif font-normal italic text-(--accent)">
              Timeline.
            </em>
          </h2>
        </div>

        <div className="relative mt-12 space-y-6 border-l-2 border-(--line) pl-6 sm:pl-9">
          {/* Internship Node */}
          <article
            data-timeline-item
            className="v2-card relative p-6 sm:p-8"
          >
            <span
              aria-hidden="true"
              className="absolute left-[-35px] top-8 flex h-4 w-4 items-center justify-center rounded-full border-2 border-(--accent) bg-(--bg) sm:left-[-47px]"
            >
              <span className="h-2 w-2 rounded-full bg-(--accent)" />
            </span>

            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-(--accent-dark) px-3 py-1 text-xs font-bold text-white">
                    <Briefcase className="h-3.5 w-3.5" />
                    <span>{role.type} · {role.period}</span>
                  </span>
                  <span className="text-xs font-bold uppercase tracking-wider text-(--ink-3)">
                    {role.location}
                  </span>
                </div>
                <h3 className="mt-3 text-2xl font-black tracking-tight text-(--ink)">
                  {role.role} — {role.company}
                </h3>
                <p className="mt-2 max-w-3xl text-sm leading-relaxed text-(--ink-2) sm:text-base">
                  {role.summary}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setExpanded((prev) => (prev === "ulektz" ? "" : "ulektz"))}
                aria-expanded={expanded === "ulektz"}
                className="inline-flex items-center gap-1.5 rounded-full border border-(--line) bg-(--bg) px-3.5 py-2 text-xs font-bold text-(--ink) hover:border-(--accent)"
              >
                <span>{expanded === "ulektz" ? "Hide details" : "View details"}</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${
                    expanded === "ulektz" ? "rotate-180" : ""
                  }`}
                />
              </button>
            </div>

            {expanded === "ulektz" && (
              <div className="mt-6 border-t border-(--line) pt-5">
                <ul className="space-y-2.5">
                  {role.achievements.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-(--ink-2)"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-(--accent)" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-2">
                  {role.skills.map((s) => (
                    <span
                      key={s}
                      className="rounded-full border border-(--line) bg-(--bg) px-3 py-1 text-xs font-bold text-(--ink-2)"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </article>

          {/* Education Nodes */}
          {EDUCATION.map((edu) => {
            const isOpen = expanded === edu.id;
            return (
              <article
                key={edu.id}
                data-timeline-item
                className="v2-card relative p-6 sm:p-8"
              >
                <span
                  aria-hidden="true"
                  className="absolute left-[-35px] top-8 flex h-4 w-4 items-center justify-center rounded-full border-2 border-(--ink-3) bg-(--bg) sm:left-[-47px]"
                />

                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-(--line) bg-(--accent-tint) px-3 py-1 text-xs font-bold text-(--accent-text)">
                        <GraduationCap className="h-3.5 w-3.5" />
                        <span>{edu.period}</span>
                      </span>
                      <span className="rounded-full border border-(--line) bg-(--bg) px-3 py-1 text-xs font-extrabold text-(--ink)">
                        {edu.metric}
                      </span>
                    </div>
                    <h3 className="mt-3 text-xl font-black tracking-tight text-(--ink) sm:text-2xl">
                      {edu.degree}
                    </h3>
                    <p className="mt-1 text-sm font-semibold text-(--ink-2)">
                      {edu.institution}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setExpanded((prev) => (prev === edu.id ? "" : edu.id))}
                    aria-expanded={isOpen}
                    className="inline-flex items-center gap-1.5 rounded-full border border-(--line) bg-(--bg) px-3.5 py-2 text-xs font-bold text-(--ink) hover:border-(--accent)"
                  >
                    <span>{isOpen ? "Hide details" : "View details"}</span>
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                </div>

                {isOpen && (
                  <ul className="mt-5 space-y-2 border-t border-(--line) pt-4">
                    {edu.highlights.map((h) => (
                      <li
                        key={h}
                        className="flex items-start gap-2.5 text-sm text-(--ink-2)"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-(--accent)" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
