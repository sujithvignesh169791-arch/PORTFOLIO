"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Star, GitFork, Users, FolderGit2, Activity, ExternalLink, Code2, ArrowUpRight } from "lucide-react";
import { GitHubIcon } from "@/components/ui/BrandIcons";
import { PERSON } from "@/lib/site";

const FEATURED_REPO_BADGES: Record<string, { label: string; href?: string }> = {
  "FINAL-PROJECT": { label: "Featured · LEXIAI", href: "/work/lexiai" },
  PORTFOLIO: { label: "Featured · Portfolio V2" },
};

type GitHubPayload = {
  ok: boolean;
  fallback: boolean;
  username: string;
  profileUrl: string;
  publicRepos?: number;
  followers?: number;
  totalStars?: number;
  languages?: { name: string; count: number }[];
  topRepos?: {
    id: number;
    name: string;
    description: string | null;
    url: string;
    stars: number;
    forks: number;
    language: string | null;
    updatedAt: string;
  }[];
  recentActivity?: {
    id: string;
    type: string;
    repo: string;
    createdAt: string;
  }[];
  activityTimeline?: { date: string; count: number }[];
  message?: string;
};

export default function GitHubDashboard() {
  const sectionRef = useRef<HTMLElement>(null);
  const [data, setData] = useState<GitHubPayload | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    let active = true;
    let fetched = false;

    const loadStats = () => {
      if (fetched) return;
      fetched = true;
      fetch("/api/github")
        .then((res) => res.json())
        .then((json: GitHubPayload) => {
          if (active) {
            setData(json);
            setLoading(false);
          }
        })
        .catch(() => {
          if (active) {
            setData({
              ok: false,
              fallback: true,
              username: PERSON.githubUsername,
              profileUrl: PERSON.githubUrl,
              message: "Unable to load live GitHub stats.",
            });
            setLoading(false);
          }
        });
    };

    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          io.disconnect();
          loadStats();
        }
      },
      { rootMargin: "450px 0px" }
    );
    io.observe(el);

    return () => {
      active = false;
      io.disconnect();
    };
  }, []);

  const totalLangRepos =
    data?.languages?.reduce((acc, item) => acc + item.count, 0) ?? 0;

  return (
    <section
      id="github"
      ref={sectionRef}
      className="cv-section relative py-20 sm:py-28 px-5 sm:px-8 max-w-[1280px] mx-auto"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div>
          <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-(--accent)">
            GitHub Activity
          </p>
          <h2 className="mt-3 text-3xl sm:text-5xl font-black tracking-tight leading-[1.03]">
            Open-source{" "}
            <em className="font-serif italic font-normal text-(--accent)">
              repositories &amp; commits.
            </em>
          </h2>
        </div>

        <a
          href={PERSON.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 self-start rounded-full border border-(--line) bg-(--card) px-5 py-2.5 text-xs font-bold text-(--ink) hover:border-(--accent) hover:text-(--accent) transition-colors"
        >
          <GitHubIcon className="h-4 w-4" />
          @{PERSON.githubUsername}
          <ExternalLink className="h-3.5 w-3.5" />
        </a>
      </div>

      {loading ? (
        <div className="v2-card h-28 animate-pulse bg-(--card) p-6" />
      ) : data?.ok ? (
        <div className="space-y-6">
          {/* Primary Spotlight: Public Repositories & Core Stack + Secondary Stars/Followers */}
          <div className="v2-card p-6 sm:p-7 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-(--accent-tint) text-(--accent)">
                <FolderGit2 className="h-6 w-6" />
              </span>
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-(--ink-3)">
                  Public Repositories
                </p>
                <div className="mt-1 flex flex-wrap items-baseline gap-3">
                  <p className="text-3xl font-black text-(--ink)">
                    {data.publicRepos ?? 0}
                  </p>
                  {data.languages && data.languages.length > 0 && (
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-(--ink-2)">
                      <Code2 className="h-3.5 w-3.5 text-(--accent)" />
                      Active in {data.languages.slice(0, 3).map((l) => l.name).join(" · ")}
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Secondary profile metadata pills */}
            <div className="flex flex-wrap items-center gap-2.5 text-xs font-semibold text-(--ink-2)">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-(--line) bg-(--bg) px-3.5 py-1.5">
                <Users className="h-3.5 w-3.5 text-(--ink-3)" />
                <span>Followers: {data.followers ?? 0}</span>
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-(--line) bg-(--bg) px-3.5 py-1.5">
                <Star className="h-3.5 w-3.5 text-(--ink-3)" />
                <span>Stars: {data.totalStars ?? 0}</span>
              </span>
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-12">
            {/* Featured & Public Repositories List */}
            <div className="lg:col-span-7 v2-card p-6 sm:p-7">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-sm font-extrabold uppercase tracking-[0.16em] text-(--ink-3)">
                  Public Repositories &amp; Featured Work
                </h3>
                <Link
                  href="/work/lexiai"
                  className="inline-flex items-center gap-1 text-xs font-bold text-(--accent-text) hover:underline"
                >
                  <span>LEXIAI Case Study</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {data.topRepos && data.topRepos.length > 0 ? (
                  data.topRepos.map((repo) => {
                    const featured = FEATURED_REPO_BADGES[repo.name];
                    return (
                      <div
                        key={repo.id}
                        className="rounded-2xl border border-(--line) bg-(--bg) p-4 hover:border-(--accent) transition-colors flex flex-col justify-between"
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <a
                              href={repo.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="font-extrabold text-sm text-(--ink) hover:text-(--accent-text) truncate"
                            >
                              {repo.name}
                            </a>
                            {featured && (
                              <span className="shrink-0 rounded-full bg-(--accent-tint) px-2 py-0.5 text-[10px] font-bold text-(--accent-text)">
                                {featured.label}
                              </span>
                            )}
                          </div>
                          <p className="mt-1.5 text-xs text-(--ink-2) line-clamp-2">
                            {repo.description || "Verified public repository"}
                          </p>
                        </div>
                        <div className="mt-3 flex items-center justify-between text-[11px] font-semibold text-(--ink-3)">
                          <span className="font-bold text-(--ink-2)">
                            {repo.language ?? "Code"}
                          </span>
                          <div className="inline-flex items-center gap-3">
                            <span>Updated {repo.updatedAt.slice(0, 10)}</span>
                            <span className="inline-flex items-center gap-1">
                              <GitFork className="h-3 w-3" />
                              {repo.forks}
                            </span>
                          </div>
                        </div>
                      </div>
                    );
                  })
                ) : (
                  <p className="text-sm text-(--ink-2)">
                    No public non-fork repositories returned yet.
                  </p>
                )}
              </div>
            </div>

            {/* Languages & Public Activity Timeline */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              <div className="v2-card p-6 sm:p-7">
                <h3 className="text-sm font-extrabold uppercase tracking-[0.16em] text-(--ink-3)">
                  Repository Languages
                </h3>
                {data.languages && data.languages.length > 0 ? (
                  <div className="mt-4 space-y-3">
                    {data.languages.map((langItem) => {
                      const pct =
                        totalLangRepos > 0
                          ? Math.round((langItem.count / totalLangRepos) * 100)
                          : 0;
                      return (
                        <div key={langItem.name}>
                          <div className="flex justify-between text-xs font-bold mb-1">
                            <span className="text-(--ink)">{langItem.name}</span>
                            <span className="text-(--ink-3)">
                              {langItem.count} repo{langItem.count > 1 ? "s" : ""}
                            </span>
                          </div>
                          <div className="h-2 rounded-full bg-(--bg) overflow-hidden">
                            <div
                              className="h-full rounded-full bg-(--accent)"
                              style={{ width: `${Math.max(pct, 10)}%` }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <p className="mt-3 text-sm text-(--ink-3)">
                    Language breakdown available as public repositories grow.
                  </p>
                )}
              </div>

              <div className="v2-card p-6 sm:p-7">
                <h3 className="flex items-center gap-2 text-sm font-extrabold uppercase tracking-[0.16em] text-(--ink-3)">
                  <Activity className="h-4 w-4 text-(--accent)" />
                  Recent Public Activity
                </h3>
                {data.activityTimeline && data.activityTimeline.length > 0 && (
                  <div
                    className="mt-4 flex items-end gap-1.5 h-14 px-2 py-2 rounded-xl bg-(--bg) border border-(--line)"
                    aria-label="Recent public GitHub event frequency"
                  >
                    {data.activityTimeline.map((pt) => (
                      <div
                        key={pt.date}
                        title={`${pt.date}: ${pt.count} public event(s)`}
                        className="flex-1 rounded-sm bg-(--accent)/80 hover:bg-(--accent) transition-colors"
                        style={{ height: `${Math.min(100, Math.max(22, pt.count * 25))}%` }}
                      />
                    ))}
                  </div>
                )}
                {data.recentActivity && data.recentActivity.length > 0 ? (
                  <ul className="mt-4 space-y-2 text-xs text-(--ink-2)">
                    {data.recentActivity.slice(0, 4).map((ev) => (
                      <li key={ev.id} className="flex items-center justify-between gap-2">
                        <span className="truncate">
                          <strong className="text-(--ink)">{ev.type}</strong> · {ev.repo}
                        </span>
                        <span className="shrink-0 font-mono text-[10px] text-(--ink-3)">
                          {ev.createdAt.slice(0, 10)}
                        </span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-3 text-xs text-(--ink-3)">
                    No recent public events returned by the GitHub Events API window.
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* Graceful fallback — zero fabricated data */
        <div className="v2-card p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="font-bold text-base text-(--ink)">
              GitHub Live Stats Temporarily Unavailable
            </p>
            <p className="mt-1 text-sm text-(--ink-2)">
              {data?.message ??
                "View live repositories, commit history, and stars directly on GitHub."}
            </p>
          </div>
          <a
            href={PERSON.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 self-start rounded-full bg-(--accent-dark) px-5 py-2.5 text-xs font-bold text-white hover:bg-[#9a3412] transition-colors"
          >
            <GitHubIcon className="h-4 w-4" />
            Visit GitHub Profile
          </a>
        </div>
      )}
    </section>
  );
}
