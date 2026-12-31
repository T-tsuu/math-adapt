"use client";

import { useEffect, useRef, useState } from "react";
import { Send, Sparkles } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import { MathText } from "@/components/MathText";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { cn } from "@/utils/cn";
import { EXERCISE_BY_ID } from "../constants/exercises";
import { buildFallbackReply } from "../lib/tutor/fallback";
import type { ErrorCategory } from "../types/exercise";

interface TutorMessage {
  role: "user" | "assistant";
  content: string;
  mode?: "ai" | "fallback";
}

const LABELS = {
  fr: {
    title: "Tuteur IA",
    hint: "Une question ? Posez-la ici.",
    placeholder: "Votre question…",
    send: "Envoyer",
    explain: "Expliquer mon erreur",
    proof: "Idée de la démonstration",
    ai: "OPENROUTER",
    local: "MODE LOCAL",
    intro: "Je suis là pour vous guider étape par étape, sans tout révéler.",
  },
  en: {
    title: "AI Tutor",
    hint: "Have a question? Ask away.",
    placeholder: "Your question…",
    send: "Send",
    explain: "Explain my error",
    proof: "Proof idea",
    ai: "OPENROUTER",
    local: "LOCAL MODE",
    intro: "I'm here to guide you step by step, without giving everything away.",
  },
};

export function TutorPanel({
  exerciseId,
  category,
  proofSketch,
  className,
}: {
  exerciseId?: string;
  category?: ErrorCategory;
  proofSketch?: { fr: string; en: string };
  className?: string;
}) {
  const { language } = useLanguage();
  const t = LABELS[language];
  const exercise = exerciseId ? EXERCISE_BY_ID[exerciseId] : undefined;
  const [messages, setMessages] = useState<TutorMessage[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView?.({ behavior: "smooth", block: "nearest" });
  }, [messages, loading]);

  async function send(text: string) {
    const trimmed = text.trim();
    if (!trimmed || loading) return;

    const history = messages.slice(-6).map(({ role, content }) => ({ role, content }));
    setMessages((current) => [...current, { role: "user", content: trimmed }]);
    setInput("");
    setLoading(true);

    try {
      const response = await fetch("/api/tutor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: trimmed,
          language,
          exerciseId,
          category,
          proofSketch: proofSketch?.[language],
          history,
        }),
      });
      if (!response.ok) throw new Error("Tutor request failed");
      const data = (await response.json()) as { mode?: string; reply?: string };
      const reply =
        typeof data.reply === "string" && data.reply.trim()
          ? data.reply.trim()
          : buildFallbackReply({ language, exercise, category });
      setMessages((current) => [
        ...current,
        {
          role: "assistant",
          content: reply,
          mode: data.mode === "ai" ? "ai" : "fallback",
        },
      ]);
    } catch {
      setMessages((current) => [
        ...current,
        {
          role: "assistant",
          content: buildFallbackReply({ language, exercise, category }),
          mode: "fallback",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div
      className={cn(
        "glass flex max-h-[calc(100svh-2rem)] flex-col rounded-[26px] p-5 xl:h-[calc(100svh-2rem)]",
        className,
      )}
    >
      <div className="flex items-center justify-between border-b border-ink/8 pb-4">
        <div className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-terracotta/12 text-terracotta">
            <Sparkles className="h-4 w-4" />
          </span>
          <div>
            <p className="text-[13px] font-semibold text-ink">{t.title}</p>
            <p className="text-[11px] text-ink-soft">{t.hint}</p>
          </div>
        </div>
        <span
          className={cn(
            "rounded-full px-2 py-1 font-mono text-[9px] tracking-wider",
            messages.some((m) => m.mode === "ai")
              ? "bg-sage/15 text-sage"
              : "bg-ink/8 text-ink-soft",
          )}
        >
          {messages.some((m) => m.mode === "ai") ? t.ai : t.local}
        </span>
      </div>

      <div className="min-h-0 flex-1 space-y-3 overflow-y-auto py-4">
        <div className="max-w-[90%] rounded-2xl rounded-bl-sm border border-ink/10 bg-cream-0/80 px-4 py-3 text-[13px] leading-relaxed text-ink">
          {t.intro}
        </div>
        {messages.map((message, index) => (
          <div
            key={index}
            className={cn(
              "max-w-[90%] rounded-2xl px-4 py-3 text-[13px] leading-relaxed whitespace-pre-line",
              message.role === "user"
                ? "ml-auto rounded-br-sm bg-ink text-cream-0"
                : "rounded-bl-sm border border-ink/10 bg-cream-0/80 text-ink",
            )}
          >
            {message.role === "assistant" ? (
              <MathText text={message.content} />
            ) : (
              message.content
            )}
          </div>
        ))}
        {loading && (
          <div className="inline-flex gap-1 rounded-2xl rounded-bl-sm border border-ink/10 bg-cream-0/80 px-4 py-3">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-terracotta" />
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-terracotta [animation-delay:150ms]" />
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-terracotta [animation-delay:300ms]" />
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {(category || proofSketch) && (
        <div className="mb-3 flex flex-wrap gap-2">
          {category && exercise && (
            <button
              type="button"
              onClick={() => send(t.explain)}
              disabled={loading}
              className="rounded-full border border-terracotta/30 bg-terracotta/10 px-3 py-1.5 text-[11px] font-semibold text-terracotta-deep transition-colors duration-300 hover:bg-terracotta/20 disabled:opacity-50"
            >
              {t.explain}
            </button>
          )}
          {proofSketch && (
            <button
              type="button"
              onClick={() => send(t.proof)}
              disabled={loading}
              className="rounded-full border border-ink/15 bg-cream-0/70 px-3 py-1.5 text-[11px] font-semibold text-ink transition-colors duration-300 hover:border-terracotta/40 hover:text-terracotta-deep disabled:opacity-50"
            >
              {t.proof}
            </button>
          )}
        </div>
      )}

      <form
        onSubmit={(event) => {
          event.preventDefault();
          void send(input);
        }}
        className="flex items-center gap-2"
      >
        <Input
          value={input}
          onChange={(event) => setInput(event.target.value)}
          placeholder={t.placeholder}
          aria-label={t.placeholder}
          maxLength={600}
        />
        <Button type="submit" size="icon" disabled={loading || !input.trim()} aria-label={t.send}>
          <Send className="h-4 w-4" />
        </Button>
      </form>
    </div>
  );
}
