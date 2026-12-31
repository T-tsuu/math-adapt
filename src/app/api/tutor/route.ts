import { NextResponse } from "next/server";
import { EXERCISE_BY_ID } from "@/features/portal/constants/exercises";
import { buildFallbackReply } from "@/features/portal/lib/tutor/fallback";
import { buildSystemPrompt } from "@/features/portal/lib/tutor/prompt";
import type { ErrorCategory } from "@/features/portal/types/exercise";

const VALID_CATEGORIES = new Set<ErrorCategory>([
  "syntax",
  "sign",
  "factor",
  "constant",
  "chain-rule",
  "algebra",
  "domain",
  "method",
]);

interface TutorRequestBody {
  message?: unknown;
  language?: unknown;
  exerciseId?: unknown;
  category?: unknown;
  proofSketch?: unknown;
  history?: unknown;
}

export async function POST(request: Request) {
  let body: TutorRequestBody = {};
  try {
    body = (await request.json()) as TutorRequestBody;
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const message = typeof body.message === "string" ? body.message.trim().slice(0, 600) : "";
  const language = body.language === "en" ? "en" : "fr";
  const exercise =
    typeof body.exerciseId === "string" ? EXERCISE_BY_ID[body.exerciseId] : undefined;
  const category =
    typeof body.category === "string" && VALID_CATEGORIES.has(body.category as ErrorCategory)
      ? (body.category as ErrorCategory)
      : undefined;
  const proofSketch =
    typeof body.proofSketch === "string" && body.proofSketch.trim()
      ? body.proofSketch.trim().slice(0, 1200)
      : undefined;
  const context = { exercise, category, proofSketch };

  if (!message) {
    return NextResponse.json({ error: "Message is required" }, { status: 400 });
  }

  const apiKey = process.env.OPENROUTER_API_KEY;
  if (!apiKey) {
    return NextResponse.json({
      mode: "fallback",
      reply: buildFallbackReply({ language, ...context }),
    });
  }

  const history = Array.isArray(body.history)
    ? body.history
        .filter(
          (item): item is { role: "user" | "assistant"; content: string } =>
            typeof item === "object" &&
            item !== null &&
            (item.role === "user" || item.role === "assistant") &&
            typeof item.content === "string" &&
            item.content.length > 0,
        )
        .slice(-6)
        .map((item) => ({ role: item.role, content: item.content.slice(0, 600) }))
    : [];

  try {
    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
        "HTTP-Referer": "https://mathadapt.local",
        "X-Title": "MathAdapt",
      },
      body: JSON.stringify({
        model: process.env.OPENROUTER_MODEL || "openrouter/free",
        messages: [
          { role: "system", content: buildSystemPrompt(language, context) },
          ...history,
          { role: "user", content: message },
        ],
        temperature: 0.4,
        max_tokens: 320,
      }),
      signal: AbortSignal.timeout(15000),
    });

    if (!response.ok) throw new Error(`OpenRouter responded ${response.status}`);
    const data = (await response.json()) as {
      choices?: Array<{ message?: { content?: string } }>;
    };
    const reply = data.choices?.[0]?.message?.content?.trim();
    if (!reply) throw new Error("Empty OpenRouter response");

    return NextResponse.json({ mode: "ai", reply });
  } catch {
    return NextResponse.json({
      mode: "fallback",
      reply: buildFallbackReply({ language, ...context }),
    });
  }
}
