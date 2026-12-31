import { afterEach, describe, expect, it, vi } from "vitest";
import { POST } from "./route";

function request(body: unknown): Request {
  return new Request("http://localhost/api/tutor", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
}

describe("POST /api/tutor", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.unstubAllEnvs();
  });

  it("returns 400 for invalid JSON", async () => {
    const response = await POST(
      new Request("http://localhost/api/tutor", {
        method: "POST",
        body: "{bad",
      }),
    );
    expect(response.status).toBe(400);
  });

  it("returns 400 for an empty message", async () => {
    const response = await POST(request({ message: "   " }));
    expect(response.status).toBe(400);
  });

  it("uses deterministic fallback when OPENROUTER_API_KEY is missing", async () => {
    vi.stubEnv("OPENROUTER_API_KEY", "");
    const response = await POST(
      request({
        message: "Pourquoi 3 ?",
        language: "fr",
        exerciseId: "limites-01",
        category: "factor",
      }),
    );
    const data = await response.json();
    expect(response.status).toBe(200);
    expect(data.mode).toBe("fallback");
    expect(data.reply).toContain("Indice 1");
  });

  it("calls OpenRouter with the contextual prompt when a key is configured", async () => {
    vi.stubEnv("OPENROUTER_API_KEY", "test-key");
    vi.stubEnv("OPENROUTER_MODEL", "meta-llama/llama-3.3-70b-instruct:free");
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ choices: [{ message: { content: "Regardez le facteur 3." } }] }),
    });
    vi.stubGlobal("fetch", fetchMock);

    const response = await POST(
      request({
        message: "Aide-moi",
        language: "fr",
        exerciseId: "limites-01",
        category: "factor",
        history: [{ role: "user", content: "Bonjour" }],
      }),
    );
    const data = await response.json();

    expect(data).toEqual({ mode: "ai", reply: "Regardez le facteur 3." });
    expect(fetchMock).toHaveBeenCalledTimes(1);
    const [url, options] = fetchMock.mock.calls[0] as [string, RequestInit];
    expect(url).toContain("openrouter.ai/api/v1/chat/completions");
    expect(options.headers).toMatchObject({ Authorization: "Bearer test-key" });
    const payload = JSON.parse(options.body as string);
    expect(payload.model).toBe("meta-llama/llama-3.3-70b-instruct:free");
    expect(payload.messages[0].content).toContain("sin(3x)");
    expect(payload.messages.at(-1)).toEqual({ role: "user", content: "Aide-moi" });
  });

  it("passes the proof sketch to the system prompt when provided", async () => {
    vi.stubEnv("OPENROUTER_API_KEY", "test-key");
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ choices: [{ message: { content: "Regardez le carré." } }] }),
    });
    vi.stubGlobal("fetch", fetchMock);

    await POST(
      request({
        message: "Comment prouver ?",
        language: "fr",
        exerciseId: "integration-05",
        proofSketch: "Passer en coordonnées polaires sur R^2.",
      }),
    );
    const payload = JSON.parse(fetchMock.mock.calls[0][1].body as string);
    expect(payload.messages[0].content).toContain("coordonnées polaires");
  });

  it("falls back gracefully when OpenRouter fails", async () => {
    vi.stubEnv("OPENROUTER_API_KEY", "test-key");
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: false, status: 503 }));

    const response = await POST(request({ message: "Help", language: "en" }));
    const data = await response.json();
    expect(data.mode).toBe("fallback");
    expect(data.reply).toContain("MathAdapt tutor");
  });
});
