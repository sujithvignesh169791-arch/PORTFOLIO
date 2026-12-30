"use client";

import { useState, type FormEvent } from "react";
import {
  Mail,
  Copy,
  Check,
  Send,
  FileText,
  Download,
  ExternalLink,
  AlertCircle,
} from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import { PERSON } from "@/lib/site";
import { usePortfolioModals } from "@/components/ui/PortfolioModalsContext";
import styles from "./ContactSection.module.css";

export default function ContactSection() {
  const { openResume } = usePortfolioModals();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [copied, setCopied] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{
    type: "idle" | "error" | "delivered" | "fallback";
    text: string;
    mailtoUrl?: string;
  }>({ type: "idle", text: "" });

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSON.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PERSON.email}`;
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2) {
      setStatus({ type: "error", text: "Please enter your name (at least 2 characters)." });
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setStatus({ type: "error", text: "Please enter a valid email address." });
      return;
    }
    if (message.trim().length < 10) {
      setStatus({ type: "error", text: "Please enter a message of at least 10 characters." });
      return;
    }

    setSubmitting(true);
    setStatus({ type: "idle", text: "" });

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, subject, message }),
      });
      const json = (await res.json()) as {
        ok: boolean;
        error?: string;
        message?: string;
        fallbackRequired?: boolean;
        mailtoUrl?: string;
        reason?: string;
      };

      if (json.ok) {
        setStatus({
          type: "delivered",
          text: json.message ?? "Your message has been delivered.",
        });
        setName("");
        setEmail("");
        setSubject("");
        setMessage("");
      } else if (json.fallbackRequired && json.mailtoUrl) {
        setStatus({
          type: "fallback",
          text:
            json.reason ??
            "Direct server email is not configured yet. Click below to send via your email app.",
          mailtoUrl: json.mailtoUrl,
        });
      } else {
        setStatus({
          type: "error",
          text: json.error ?? "Unable to process message. Please use email below.",
        });
      }
    } catch {
      const fallbackUrl = `mailto:${PERSON.email}?subject=${encodeURIComponent(
        subject || `Portfolio Inquiry from ${name}`
      )}&body=${encodeURIComponent(`From: ${name} (${email})\n\n${message}`)}`;
      setStatus({
        type: "fallback",
        text: "Network error reaching /api/contact. Use your email app below to send directly.",
        mailtoUrl: fallbackUrl,
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <footer
      id="contact"
      className="cv-section relative pt-20 sm:pt-28 pb-28 sm:pb-24 px-5 sm:px-8 max-w-7xl mx-auto border-t border-(--line)"
    >
      <div className="grid gap-10 lg:grid-cols-12 items-start">
        {/* Left column: CTA & verified direct links */}
        <div className="lg:col-span-5 space-y-6">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-(--accent)">
              Let&apos;s Connect
            </p>
            <h2 className="mt-3 text-3xl sm:text-5xl font-black tracking-tight leading-[1.03]">
              Open to{" "}
              <em className="font-serif italic font-normal text-(--accent)">
                full-stack &amp; AI
              </em>{" "}
              opportunities.
            </h2>
            <p className="mt-4 text-sm sm:text-base text-(--ink-2) leading-relaxed">
              Reach out for internships, software engineering roles, or collaborative builds in
              React, FastAPI, Node.js, and applied AI.
            </p>
          </div>

          <div className="v2-card p-5 space-y-4">
            <div>
              <p className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-(--ink-3)">
                Direct Email
              </p>
              <div className="mt-1.5 flex flex-wrap items-center justify-between gap-2">
                <a
                  href={`mailto:${PERSON.email}`}
                  className="font-bold text-sm sm:text-base text-(--ink) hover:text-(--accent) break-all"
                >
                  {PERSON.email}
                </a>
                <button
                  type="button"
                  onClick={copyEmail}
                  className="inline-flex items-center gap-1.5 rounded-full border border-(--line) bg-(--bg) px-3 py-1.5 text-xs font-bold text-(--ink) hover:border-(--accent) transition-colors"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-500" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copy
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="flex flex-wrap gap-2.5 pt-2 border-t border-(--line)">
              <a
                href={PERSON.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-(--line) bg-(--bg) px-4 py-2 text-xs font-bold text-(--ink) hover:border-(--accent) transition-colors"
              >
                <LinkedInIcon className="h-3.5 w-3.5 text-(--accent)" />
                LinkedIn
              </a>
              <a
                href={PERSON.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-(--line) bg-(--bg) px-4 py-2 text-xs font-bold text-(--ink) hover:border-(--accent) transition-colors"
              >
                <GitHubIcon className="h-3.5 w-3.5 text-(--accent)" />
                GitHub
              </a>
              <button
                type="button"
                onClick={openResume}
                className="inline-flex items-center gap-2 rounded-full border border-(--line) bg-(--bg) px-4 py-2 text-xs font-bold text-(--ink) hover:border-(--accent) transition-colors"
              >
                <FileText className="h-3.5 w-3.5 text-(--accent)" />
                View Resume
              </button>
              <a
                href="/resume.pdf"
                download="Sujithkumar_P_Resume.pdf"
                className="inline-flex items-center gap-2 rounded-full bg-(--accent-dark) px-4 py-2 text-xs font-bold text-white hover:bg-[#9a3412] transition-colors"
              >
                <Download className="h-3.5 w-3.5" />
                Download Resume
              </a>
            </div>
          </div>
        </div>

        {/* Right column: Contact form with honest fallback */}
        <div className="lg:col-span-7 v2-card p-6 sm:p-8">
          <h3 className="text-lg font-black text-(--ink)">Send a Message</h3>
          <p className="mt-1 text-xs text-(--ink-3)">
            Validated form. Delivers directly when email service credentials are active, or prepares
            a pre-filled email draft in your mail app.
          </p>

          <form onSubmit={handleSubmit} className="mt-5 space-y-4" noValidate>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-xs font-bold uppercase tracking-wider text-(--ink-2) mb-1.5"
                >
                  Your Name *
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Jane Doe"
                  className={`w-full rounded-xl border border-(--line) bg-(--bg) px-4 py-2.5 text-sm ${styles.formField}`}
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-xs font-bold uppercase tracking-wider text-(--ink-2) mb-1.5"
                >
                  Email Address *
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className={`w-full rounded-xl border border-(--line) bg-(--bg) px-4 py-2.5 text-sm ${styles.formField}`}
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-subject"
                className="block text-xs font-bold uppercase tracking-wider text-(--ink-2) mb-1.5"
              >
                Subject
              </label>
              <input
                id="contact-subject"
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Full Stack Developer Opportunity / Project Inquiry"
                className={`w-full rounded-xl border border-(--line) bg-(--bg) px-4 py-2.5 text-sm ${styles.formField}`}
              />
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block text-xs font-bold uppercase tracking-wider text-(--ink-2) mb-1.5"
              >
                Message *
              </label>
              <textarea
                id="contact-message"
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me about the role, project, or collaboration..."
                className={`w-full rounded-xl border border-(--line) bg-(--bg) px-4 py-2.5 text-sm ${styles.formField}`}
              />
            </div>

            {status.type !== "idle" && (
              <div
                role="status"
                className={`rounded-xl border p-4 text-xs sm:text-sm ${
                  status.type === "delivered"
                    ? "border-emerald-500/40 bg-emerald-500/10 text-(--status-ok)"
                    : status.type === "error"
                      ? "border-red-500/40 bg-red-500/10 text-(--status-err)"
                      : "border-(--accent)/40 bg-(--accent-tint) text-(--ink)"
                }`}
              >
                <div className="flex items-start gap-2.5">
                  <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                  <div className="space-y-2">
                    <p>{status.text}</p>
                    {status.mailtoUrl && (
                      <a
                        href={status.mailtoUrl}
                        className="inline-flex items-center gap-1.5 rounded-full bg-(--accent-dark) px-4 py-2 text-xs font-bold text-white hover:bg-[#9a3412] transition-colors"
                      >
                        <Mail className="h-3.5 w-3.5" />
                        Open Pre-filled Email Draft
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center gap-2 rounded-full bg-(--accent-dark) px-6 py-3 text-xs sm:text-sm font-bold text-white shadow-sm hover:bg-[#9a3412] disabled:opacity-60 transition-colors"
              >
                <Send className="h-4 w-4" />
                {submitting ? "Checking delivery..." : "Send Message"}
              </button>

              <a
                href={`mailto:${PERSON.email}`}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-(--ink-2) hover:text-(--accent)"
              >
                <Mail className="h-3.5 w-3.5" />
                Or email directly
              </a>
            </div>
          </form>
        </div>
      </div>

      {/* Bottom Legal / Copyright Bar */}
      <div className="mt-14 pt-6 border-t border-(--line) flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-(--ink-3)">
        <p>© 2026 {PERSON.name}. Built with Next.js, TypeScript, Tailwind CSS, GSAP &amp; Three.js.</p>
        <p>
          Full Stack Developer · Tamil &amp; English · Press <kbd className="rounded border border-(--line) px-1.5 py-0.5 font-mono">Ctrl+K</kbd> to navigate
        </p>
      </div>
    </footer>
  );
}
