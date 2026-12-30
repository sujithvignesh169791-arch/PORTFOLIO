"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";
import { GitHubIcon } from "@/components/ui/BrandIcons";
import { PROJECTS } from "@/content/projects";
import { useLang, L } from "@/lib/i18n";
import ThemeToggle from "@/components/layout/ThemeToggle";
import styles from "./case.module.css";

export default function CaseView({ slug }: { slug: string }) {
  const { t, lang } = useLang();

  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) return null;

  const fr = lang === "fr" ? project.fr : undefined;
  const study = { ...project.study, ...(fr?.study ?? {}) };
  const tags = fr?.tags ?? project.tags;

  const idx = PROJECTS.indexOf(project);
  const next = PROJECTS[(idx + 1) % PROJECTS.length];

  return (
    <main className={styles.page}>
      <div className={styles.bar}>
        <Link href="/#work" className={styles.back}>
          <ArrowLeft className="inline h-3.5 w-3.5 mr-1.5" />
          Back to Portfolio
        </Link>
        <div className={styles.barRight}>
          <ThemeToggle />
          <Link href="/" className={styles.logo}>
            SUJITH<i>.</i>
          </Link>
        </div>
      </div>

      <div className={styles.wrap}>
        {/* Hero */}
        <header className={styles.hero}>
          <p className={styles.kicker}>
            {t("case.kicker")} · {project.year}
            {project.award ? ` · ${project.award}` : ""}
          </p>
          <h1 className={styles.title}>{L(lang, project, "title")}</h1>
          <p className={styles.oneLiner}>{L(lang, project, "oneLiner")}</p>
          <div className={styles.meta}>
            <div>
              <b>{t("case.role")}</b>
              <span>{study.role}</span>
            </div>
            <div>
              <b>{t("case.timeline")}</b>
              <span>{study.timeline}</span>
            </div>
            <div>
              <b>{t("case.focus")}</b>
              <span>{tags.join(" · ")}</span>
            </div>
            {project.site && (
              <div>
                <b>{t("case.site")}</b>
                <span>
                  <a
                    className={styles.siteLink}
                    href={project.site.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {project.site.label} <ExternalLink className="inline h-3.5 w-3.5 ml-0.5" />
                  </a>
                </span>
              </div>
            )}
            {project.repo ? (
              <div>
                <b>{t("case.repo")}</b>
                <span>
                  <a
                    className={styles.siteLink}
                    href={project.repo}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    GitHub <GitHubIcon className="inline h-3.5 w-3.5 ml-0.5" />
                  </a>
                </span>
              </div>
            ) : project.repoNote ? (
              <div>
                <b>{t("case.repo")}</b>
                <span>{project.repoNote}</span>
              </div>
            ) : null}
          </div>

          {project.cover ? (
            <div
              className={styles.cover}
              style={{
                background: project.cover.bg,
                color: project.cover.ink === "light" ? "#fff" : "var(--ink)",
              }}
            >
              {project.cover.src && project.cover.variant === "photo" ? (
                <Image
                  className={styles.coverPhoto}
                  src={project.cover.src}
                  alt={`${project.title} screenshot`}
                  fill
                  sizes="(max-width: 880px) 100vw, 880px"
                  style={
                    project.cover.focus ? { objectPosition: project.cover.focus } : undefined
                  }
                />
              ) : (
                <span className={styles.coverMark}>{project.cover.mark}</span>
              )}
            </div>
          ) : null}
        </header>

        {/* Context */}
        <section className={styles.section}>
          <p className={styles.secLabel}>{t("case.context")}</p>
          <p className={styles.body}>{study.context}</p>
        </section>

        {/* Problem & Solution */}
        <section className={styles.section}>
          <p className={styles.secLabel}>{t("case.problem")}</p>
          <p className={styles.problem}>{study.problem}</p>
          <div className={styles.solutionBox}>
            <span className={styles.solutionLabel}>Proposed Solution</span>
            <p>{study.solution}</p>
          </div>
        </section>

        {/* Features */}
        <section className={styles.section}>
          <p className={styles.secLabel}>Key Features</p>
          <div className={styles.outcomes}>
            {study.features.map((feat) => (
              <p className={styles.outcome} key={feat}>
                <span>✦</span> {feat}
              </p>
            ))}
          </div>
        </section>

        {/* Technical Architecture */}
        <section className={styles.section}>
          <p className={styles.secLabel}>Technical Architecture</p>
          <div className={styles.decisions}>
            {study.architecture.map((arch) => (
              <div className={styles.decision} key={arch.layer}>
                <h2>{arch.layer}</h2>
                <p>{arch.detail}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Process */}
        <section className={styles.section}>
          <p className={styles.secLabel}>{t("case.process")}</p>
          <div className={styles.steps}>
            {study.process.map((s, i) => (
              <div className={styles.step} key={s.title}>
                <span className={styles.stepN}>0{i + 1}</span>
                <div>
                  <h2>{s.title}</h2>
                  <p>{s.body}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Decisions */}
        <section className={styles.section}>
          <p className={styles.secLabel}>{t("case.decisions")}</p>
          <div className={styles.decisions}>
            {study.decisions.map((d) => (
              <div className={styles.decision} key={d.title}>
                <h2>{d.title}</h2>
                <p>{d.why}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Challenges & Solutions */}
        <section className={styles.section}>
          <p className={styles.secLabel}>Challenges &amp; Solutions</p>
          <div className={styles.steps}>
            {study.challenges.map((c, i) => (
              <div className={styles.step} key={c.challenge}>
                <span className={styles.stepN}>C{i + 1}</span>
                <div>
                  <h2>{c.challenge}</h2>
                  <p>{c.resolution}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Outcome & Future Improvements */}
        <section className={styles.section}>
          <p className={styles.secLabel}>{t("case.outcome")}</p>
          <div className={styles.outcomes}>
            {study.outcomes.map((o) => (
              <p className={styles.outcome} key={o}>
                <span>✦</span> {o}
              </p>
            ))}
          </div>
          {study.futureImprovements.length > 0 && (
            <div className={styles.solutionBox}>
              <span className={styles.solutionLabel}>Planned Future Improvements</span>
              <ul className={styles.futureList}>
                {study.futureImprovements.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          )}
        </section>

        {/* Reflection */}
        <section className={styles.section}>
          <p className={styles.secLabel}>{t("case.reflection")}</p>
          <p className={styles.reflection}>&ldquo;{study.reflection}&rdquo;</p>
        </section>

        {/* Footer Nav */}
        <nav className={styles.footNav}>
          <Link href="/#work" className={styles.back}>
            {t("case.all")}
          </Link>
          <Link href={`/work/${next.slug}`} className={styles.nextLink}>
            <small>{t("case.next")}</small>
            <span>
              {L(lang, next, "title")} <ArrowRight className="inline h-4 w-4 text-(--accent)" />
            </span>
          </Link>
        </nav>
      </div>
    </main>
  );
}
