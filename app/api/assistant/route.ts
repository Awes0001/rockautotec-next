import { NextResponse } from "next/server";
import { readAiFlags, readLlmConfig } from "@/lib/ai/config";
import { chat } from "@/lib/ai/llm";
import { passesGuardrails } from "@/lib/ai/guardrails";
import { answer, containsVin, type AssistantReply, type Vehicle } from "@/lib/support/assistant";
import { PART_TYPE_PAGES } from "@/lib/part-type-content";
import { MAKES } from "@/lib/makes";
import { isDatabaseConfigured } from "@/lib/server/db";
import { rateLimit } from "@/lib/server/rate-limit";
import { requestMeta } from "@/lib/server/request";
import { rejectUntrustedPost } from "@/lib/server/public-guard";
import { clean } from "@/lib/validation";

/**
 * Website support assistant (feature flag AI_SUPPORT_ASSISTANT=on; 404 otherwise).
 *
 * Answers come from lib/support/assistant.ts: fixed replies and sentences from our published pages,
 * never prices, stock, delivery dates or fitment promises. If AI_SUPPORT_LLM=on and a licensed
 * provider is configured (lib/ai/config.ts), a model may reword an answer; the wording is used only
 * if it passes the guardrails against the page text, otherwise the original answer is returned.
 *
 * Privacy: questions are not stored or logged; logs hold only the intent, outcome and timing.
 */
export const dynamic = "force-dynamic";

const CACHE = new Map<string, { at: number; reply: PublicReply }>();
const CACHE_MS = 10 * 60 * 1000;
const CACHE_MAX = 300;
/** Per-instance fallback limit when the database rate limiter is not configured. */
const LOCAL_HITS = new Map<string, { start: number; hits: number }>();

type PublicReply = Omit<AssistantReply, "grounding"> & { rephrased: boolean };

async function allowed(ip: string): Promise<boolean> {
  if (isDatabaseConfigured()) {
    try {
      // The database can take seconds to wake (serverless Postgres); a customer should not wait for
      // it, so after 1.5 s the per-instance limiter below decides instead.
      const result = await Promise.race([
        rateLimit(`assistant:${ip}`, 30, 10 * 60),
        new Promise<"slow">((resolve) => setTimeout(() => resolve("slow"), 1500)),
      ]);
      if (result !== "slow") return result;
    } catch {
      // Fall through to the local limiter if the database is unavailable.
    }
  }
  const now = Date.now();
  const entry = LOCAL_HITS.get(ip);
  if (!entry || now - entry.start > 10 * 60 * 1000) {
    LOCAL_HITS.set(ip, { start: now, hits: 1 });
    if (LOCAL_HITS.size > 5000) LOCAL_HITS.clear();
    return true;
  }
  entry.hits++;
  return entry.hits <= 30;
}

function cleanVehicle(value: unknown): Vehicle {
  if (typeof value !== "object" || value === null) return {};
  const v = value as Record<string, unknown>;
  const out: Vehicle = {};
  for (const key of ["year", "make", "model", "engine", "trim"] as const) {
    const s = clean(v[key], 40);
    if (s && /^[\w .\-/]+$/.test(s)) out[key] = s;
  }
  // Only values the assistant itself could have produced are kept.
  if (out.year && !/^(19[5-9]\d|20[0-3]\d)$/.test(out.year)) delete out.year;
  if (out.make && !MAKES.some((m) => m.name === out.make)) {
    delete out.make;
    delete out.model;
  }
  return out;
}

export async function POST(request: Request) {
  const t0 = Date.now();
  if (!readAiFlags(process.env).supportAssistant) return NextResponse.json({ error: "Not found" }, { status: 404 });
  const rejected = rejectUntrustedPost(request);
  if (rejected) return rejected;

  let body: Record<string, unknown>;
  try {
    const parsed: unknown = await request.json();
    if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) throw new Error();
    body = parsed as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Please send a question." }, { status: 400 });
  }
  const message = clean(body.message, 500);
  if (message.length < 2) return NextResponse.json({ error: "Please type a question." }, { status: 400 });
  const vehicle = cleanVehicle(body.vehicle);
  const contextPart = clean((body.context as Record<string, unknown> | undefined)?.part, 60);
  const part = PART_TYPE_PAGES.some((p) => p.partType === contextPart) ? contextPart : undefined;

  const { ip } = await requestMeta();
  const tLimit = Date.now();
  const ok = await allowed(ip);
  const limitMs = Date.now() - tLimit;
  if (!ok) {
    return NextResponse.json({ error: "Too many questions in a short time. Please call 1-844-408-3004." }, { status: 429 });
  }

  const started = Date.now();
  const cacheKey = JSON.stringify([message.toLowerCase(), vehicle, part ?? ""]);
  const cached = CACHE.get(cacheKey);
  if (cached && Date.now() - cached.at < CACHE_MS) return NextResponse.json(cached.reply);

  const reply = answer(message, vehicle, { part });
  const { grounding, ...publicPart } = reply;
  let out: PublicReply = { ...publicPart, rephrased: false };
  let llmOutcome = "off";

  const flags = readAiFlags(process.env);
  if (flags.supportLlm && reply.intent === "answer" && grounding) {
    const config = readLlmConfig(process.env);
    const result = await chat(
      config,
      [
        {
          role: "system",
          content:
            "You are Elite Enterprizes' website assistant. Rewrite ANSWER as a friendly reply to QUESTION in at most 3 short sentences, using only facts stated in PASSAGE. Never add prices, stock, delivery dates or times, part numbers, brand claims or promises that a part will fit. If PASSAGE does not answer QUESTION, reply exactly NO_ANSWER.",
        },
        { role: "user", content: `QUESTION: ${message}\n\nANSWER: ${reply.text}\n\nPASSAGE: ${grounding}` },
      ],
      { maxTokens: 220, timeoutMs: 8000 },
    );
    if (!result.ok) llmOutcome = result.error;
    else if (result.text.includes("NO_ANSWER")) llmOutcome = "no-answer";
    else if (!passesGuardrails(result.text, `${grounding} ${reply.text}`)) llmOutcome = "guardrail-rejected";
    else {
      out = { ...out, text: result.text.slice(0, 700), rephrased: true };
      llmOutcome = "used";
    }
  }

  console.info(JSON.stringify({ evt: "assistant", intent: reply.intent, escalate: reply.escalate, llm: llmOutcome, ms: Date.now() - started, limitMs }));
  // Never keep a message that contained a card number or a VIN, even in memory.
  if (reply.intent !== "card-number" && !containsVin(message)) {
    if (CACHE.size >= CACHE_MAX) CACHE.delete(CACHE.keys().next().value as string);
    CACHE.set(cacheKey, { at: Date.now(), reply: out });
  }
  // Timing only (no content), so slow steps can be seen in the browser's network panel.
  return NextResponse.json(out, {
    headers: { "Server-Timing": `limit;dur=${limitMs}, answer;dur=${Date.now() - started}, total;dur=${Date.now() - t0}` },
  });
}

/**
 * Warm-up: the widget calls this when the chat opens so the first answer is not slowed by a cold
 * server start. No database, no content; 204 when the assistant is on, 404 when it is off.
 */
export async function GET() {
  if (!readAiFlags(process.env).supportAssistant) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return new NextResponse(null, { status: 204, headers: { "Cache-Control": "no-store" } });
}
