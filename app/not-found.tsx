"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import ThemeToggle from "@/components/layout/ThemeToggle";

export default function NotFound() {
  return (
    <main className="relative z-5 flex min-h-svh flex-col items-center justify-center px-6 py-16 text-center">
      <div className="fixed top-5 right-5">
        <ThemeToggle />
      </div>

      <div className="v2-card max-w-lg p-8 sm:p-12">
        <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-(--accent)">
          404 · Route Not Found
        </p>
        <h1 className="mt-4 text-4xl sm:text-6xl font-black tracking-tight leading-none text-(--ink)">
          Page not{" "}
          <em className="font-serif italic font-normal text-(--accent)">
            found.
          </em>
        </h1>
        <p className="mt-4 text-sm sm:text-base text-(--ink-2) leading-relaxed">
          The page you requested does not exist or may have moved. Head back to Sujithkumar P&apos;s
          portfolio to explore projects, skills, and resume details.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full bg-(--accent-dark) px-6 py-3 text-xs sm:text-sm font-bold text-white shadow-sm hover:bg-[#9a3412] transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Return to Portfolio
          </Link>
          <Link
            href="/#work"
            className="inline-flex items-center gap-2 rounded-full border border-(--line) bg-(--bg) px-6 py-3 text-xs sm:text-sm font-bold text-(--ink) hover:border-(--accent) transition-colors"
          >
            Explore Projects
          </Link>
        </div>
      </div>
    </main>
  );
}
