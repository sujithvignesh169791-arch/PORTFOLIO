import { NextResponse } from "next/server";
import { PERSON } from "@/lib/site";

export const revalidate = 3600;

type GitHubUser = {
  login: string;
  public_repos: number;
  followers: number;
  following: number;
  html_url: string;
  avatar_url: string;
};

type GitHubRepo = {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  stargazers_count: number;
  forks_count: number;
  language: string | null;
  updated_at: string;
  fork: boolean;
};

type GitHubEvent = {
  id: string;
  type: string;
  created_at: string;
  repo: { name: string };
};

export async function GET() {
  const username = PERSON.githubUsername;
  const headers: HeadersInit = {
    Accept: "application/vnd.github+json",
    "User-Agent": "sujithkumar-portfolio-v2",
  };
  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  try {
    const [userRes, reposRes, eventsRes] = await Promise.all([
      fetch(`https://api.github.com/users/${username}`, {
        headers,
        next: { revalidate: 3600 },
      }),
      fetch(`https://api.github.com/users/${username}/repos?per_page=100&sort=updated`, {
        headers,
        next: { revalidate: 3600 },
      }),
      fetch(`https://api.github.com/users/${username}/events/public?per_page=30`, {
        headers,
        next: { revalidate: 3600 },
      }),
    ]);

    if (!userRes.ok) {
      return NextResponse.json(
        {
          ok: false,
          fallback: true,
          username,
          profileUrl: PERSON.githubUrl,
          message: `GitHub API returned status ${userRes.status}`,
        },
        { status: 200 }
      );
    }

    const user = (await userRes.json()) as GitHubUser;
    const repos = reposRes.ok ? ((await reposRes.json()) as GitHubRepo[]) : [];
    const events = eventsRes.ok ? ((await eventsRes.json()) as GitHubEvent[]) : [];

    const ownRepos = repos.filter((r) => !r.fork);
    const totalStars = ownRepos.reduce((sum, r) => sum + (r.stargazers_count ?? 0), 0);

    const langCounts = new Map<string, number>();
    for (const r of ownRepos) {
      if (r.language) {
        langCounts.set(r.language, (langCounts.get(r.language) ?? 0) + 1);
      }
    }
    const languages = Array.from(langCounts.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 6)
      .map(([name, count]) => ({ name, count }));

    const topRepos = [...ownRepos]
      .sort(
        (a, b) =>
          b.stargazers_count - a.stargazers_count ||
          new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime()
      )
      .slice(0, 4)
      .map((r) => ({
        id: r.id,
        name: r.name,
        description: r.description,
        url: r.html_url,
        stars: r.stargazers_count,
        forks: r.forks_count,
        language: r.language,
        updatedAt: r.updated_at,
      }));

    // Real public activity counts over recent event dates (never fabricated)
    const dayCounts = new Map<string, number>();
    for (const ev of events) {
      const day = ev.created_at.slice(0, 10);
      dayCounts.set(day, (dayCounts.get(day) ?? 0) + 1);
    }
    const activityTimeline = Array.from(dayCounts.entries())
      .sort((a, b) => a[0].localeCompare(b[0]))
      .map(([date, count]) => ({ date, count }));

    const recentActivity = events.slice(0, 6).map((ev) => ({
      id: ev.id,
      type: ev.type.replace(/Event$/, ""),
      repo: ev.repo.name,
      createdAt: ev.created_at,
    }));

    return NextResponse.json({
      ok: true,
      fallback: false,
      username: user.login,
      profileUrl: user.html_url,
      publicRepos: user.public_repos,
      followers: user.followers,
      following: user.following,
      totalStars,
      languages,
      topRepos,
      recentActivity,
      activityTimeline,
      fetchedAt: new Date().toISOString(),
    });
  } catch {
    return NextResponse.json(
      {
        ok: false,
        fallback: true,
        username,
        profileUrl: PERSON.githubUrl,
        message: "Unable to reach GitHub REST API right now.",
      },
      { status: 200 }
    );
  }
}
