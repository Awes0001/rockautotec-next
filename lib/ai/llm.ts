/**
 * Minimal OpenAI-compatible chat client (NVIDIA NIM endpoints use this API shape).
 *
 * Server-side only: it is called from route handlers and scripts with a config built from
 * process.env (lib/ai/config.ts). It is never imported by a client component, so the API key never
 * reaches the browser. `fetchImpl` is injectable so tests run without network.
 *
 * No retries on purpose: callers fall back to the deterministic answer instead of waiting.
 */
import type { LlmConfig } from "./config.ts";

export type ChatMessage = { role: "system" | "user" | "assistant"; content: string };

export type LlmResult =
  | { ok: true; text: string; model: string; ms: number }
  | { ok: false; error: "not-configured" | "rate-limited" | "timeout" | "http" | "bad-response"; detail: string; ms: number };

export async function chat(
  config: LlmConfig,
  messages: ChatMessage[],
  options: { maxTokens?: number; temperature?: number; timeoutMs?: number; fetchImpl?: typeof fetch } = {},
): Promise<LlmResult> {
  const started = Date.now();
  const ms = () => Date.now() - started;
  if (!config.usable) return { ok: false, error: "not-configured", detail: config.reason, ms: 0 };
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), options.timeoutMs ?? 20000);
  try {
    const res = await (options.fetchImpl ?? fetch)(`${config.baseUrl}/chat/completions`, {
      method: "POST",
      headers: { Authorization: `Bearer ${config.apiKey}`, "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        model: config.model,
        messages,
        temperature: options.temperature ?? 0.2,
        max_tokens: options.maxTokens ?? 600,
        stream: false,
      }),
      signal: controller.signal,
    });
    if (res.status === 429) return { ok: false, error: "rate-limited", detail: "Provider rate limit (HTTP 429).", ms: ms() };
    if (!res.ok) return { ok: false, error: "http", detail: `HTTP ${res.status}`, ms: ms() };
    const data = (await res.json()) as { choices?: { message?: { content?: unknown } }[]; model?: unknown };
    const text = data.choices?.[0]?.message?.content;
    if (typeof text !== "string" || !text.trim()) return { ok: false, error: "bad-response", detail: "No message content.", ms: ms() };
    // Some reasoning models prepend <think>…</think>; only the final answer is used.
    const answer = text.replace(/<think>[\s\S]*?<\/think>/g, "").trim();
    return { ok: true, text: answer, model: typeof data.model === "string" ? data.model : config.model, ms: ms() };
  } catch (e) {
    const aborted = e instanceof Error && e.name === "AbortError";
    return { ok: false, error: aborted ? "timeout" : "http", detail: aborted ? "Timed out." : "Network error.", ms: ms() };
  } finally {
    clearTimeout(timer);
  }
}
