"use client";

import { useState, useRef, useEffect, type FormEvent } from "react";
import { Bot, X, Send, Sparkles } from "lucide-react";
import { usePortfolioModals } from "@/components/ui/PortfolioModalsContext";
import { answerPortfolioQuestion, SUGGESTED_QUESTIONS } from "@/lib/assistant";

type ChatMsg = {
  id: string;
  role: "assistant" | "user";
  text: string;
};

export default function PortfolioAssistant() {
  const { assistantOpen, openAssistant, closeAssistant } = usePortfolioModals();
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMsg[]>([
    {
      id: "welcome",
      role: "assistant",
      text: "Hi! I am Ask Sujith AI — a local, rule-based portfolio Q&A assistant. Ask me about Sujithkumar P's projects, skills, ULektz internship, education, certifications, hackathons, or contact links.",
    },
  ]);

  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!assistantOpen) return;
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, assistantOpen]);

  const askQuestion = (questionText: string) => {
    const clean = questionText.trim();
    if (!clean) return;
    const answer = answerPortfolioQuestion(clean);
    setMessages((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, role: "user", text: clean },
      { id: `a-${Date.now() + 1}`, role: "assistant", text: answer.reply },
    ]);
    setInput("");
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    askQuestion(input);
  };

  return (
    <>
      {!assistantOpen && (
        <button
          type="button"
          onClick={openAssistant}
          aria-label="Open Ask Sujith AI assistant"
          className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-4 sm:right-5 z-85 inline-flex min-h-[44px] items-center gap-2 rounded-full bg-(--accent-dark) px-3.5 py-2.5 sm:px-4 sm:py-3 text-xs sm:text-sm font-bold text-white shadow-(--shadow-lg) hover:bg-[#9a3412] transition-transform hover:scale-[1.03]"
        >
          <Bot className="h-4 w-4 shrink-0" />
          <span className="hidden min-[380px]:inline">Ask Sujith AI</span>
          <span className="min-[380px]:hidden">Ask AI</span>
        </button>
      )}

      {assistantOpen && (
        <div
          role="dialog"
          aria-modal="false"
          aria-label="Ask Sujith AI portfolio Q&A assistant"
          className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-4 sm:right-5 z-95 flex w-[calc(100vw-2rem)] sm:w-[calc(100vw-2.5rem)] max-w-md flex-col overflow-hidden rounded-[24px] border border-(--line) bg-(--card) text-(--ink) shadow-(--shadow-lg)"
          style={{ maxHeight: "min(78vh, 560px)" }}
        >
          {/* Header */}
          <div className="flex items-center justify-between gap-3 border-b border-(--line) bg-(--bg-secondary) px-4 py-3.5">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-(--accent) text-white">
                <Sparkles className="h-4 w-4" />
              </span>
              <div>
                <h2 className="text-sm font-black leading-tight">Ask Sujith AI</h2>
                <p className="text-[10.5px] font-semibold text-(--ink-3)">
                  Rule-based portfolio Q&amp;A assistant · Verified facts only
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={closeAssistant}
              aria-label="Close Ask Sujith AI"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-(--line) bg-(--card) text-(--ink) hover:border-(--accent)"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Messages */}
          <div ref={listRef} className="flex-1 overflow-y-auto p-4 space-y-3 bg-(--bg)">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[85%] whitespace-pre-line rounded-2xl px-3.5 py-2.5 text-xs sm:text-[13px] leading-relaxed ${
                    m.role === "user"
                      ? "bg-(--accent) text-white font-medium"
                      : "border border-(--line) bg-(--card) text-(--ink-2)"
                  }`}
                >
                  {m.text}
                </div>
              </div>
            ))}
          </div>

          {/* Suggested Prompts */}
          <div className="flex gap-1.5 overflow-x-auto border-t border-(--line) bg-(--card) px-3 py-2">
            {SUGGESTED_QUESTIONS.map((sq) => (
              <button
                key={sq}
                type="button"
                onClick={() => askQuestion(sq)}
                className="shrink-0 rounded-full border border-(--line) bg-(--bg) px-2.5 py-1 text-[11px] font-semibold text-(--ink-2) hover:border-(--accent) hover:text-(--accent) transition-colors"
              >
                {sq}
              </button>
            ))}
          </div>

          {/* Input */}
          <form
            onSubmit={onSubmit}
            className="flex items-center gap-2 border-t border-(--line) bg-(--card) p-3"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about LEXIAI, skills, ULektz..."
              aria-label="Ask a question about Sujithkumar P"
              className="flex-1 rounded-full border border-(--line) bg-(--bg) px-3.5 py-2 text-xs text-(--ink) placeholder:text-(--ink-3)"
            />
            <button
              type="submit"
              aria-label="Send question"
              className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-(--accent-dark) text-white hover:bg-[#9a3412] transition-colors"
            >
              <Send className="h-3.5 w-3.5" />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
