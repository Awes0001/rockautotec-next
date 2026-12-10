"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Send, X } from "lucide-react";

type Vehicle = { year?: string; make?: string; model?: string; engine?: string; trim?: string };
type Reply = {
  intent: string;
  text: string;
  sources: { title: string; url: string }[];
  actions: { label: string; href: string }[];
  escalate: boolean;
  vehicle: Vehicle;
  part?: string;
};
/** An error whose message is meant for the customer (from our API); anything else gets a generic message. */
class ShownError extends Error {}

type Turn = { role: "user"; text: string } | { role: "assistant"; reply: Reply } | { role: "error"; text: string };

const PHONE = "1-844-408-3004";

/** Official RockAutoTec logo (owner-supplied, square, white background), shown at its own 1:1 proportions. */
function BrandLogo({ size }: { size: number }) {
  return (
    // A rounded square, not a circle, so no corner of the logo is clipped.
    <span className="flex shrink-0 items-center justify-center rounded-lg bg-white p-0.5 ring-1 ring-black/5" style={{ width: size, height: size }}>
      <Image src="/brand/rockautotec-logo-96.png" alt="" width={size} height={size} className="h-full w-full object-contain" />
    </span>
  );
}
const QUICK = [
  "Will a part fit my vehicle?",
  "How do I get a price?",
  "How does shipping work?",
  "How do returns work?",
];

/**
 * Website support assistant (rendered only when the AI_SUPPORT_ASSISTANT flag allows it; see
 * app/layout.tsx and lib/ai/config.ts). Rule-based: answers come from pages published on this site,
 * never from a live AI model. Nothing is stored; closing the page clears the chat.
 */
export default function SupportAssistant() {
  const pathname = usePathname() ?? "";
  const [open, setOpen] = useState(false);
  const [turns, setTurns] = useState<Turn[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [slow, setSlow] = useState(false);
  const [vehicle, setVehicle] = useState<Vehicle>({});
  const [part, setPart] = useState<string | undefined>();
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const launcherRef = useRef<HTMLButtonElement>(null);
  // While a page form (quote request, contact) is on screen the launcher steps aside so it never sits
  // on top of a form field; it comes back when the form scrolls away.
  const [formInView, setFormInView] = useState(false);

  useEffect(() => {
    const forms = [...document.querySelectorAll("main form")];
    if (forms.length === 0 || typeof IntersectionObserver === "undefined") return;
    const visible = new Set<Element>();
    const observer = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) visible.add(e.target);
        else visible.delete(e.target);
      }
      setFormInView(visible.size > 0);
    });
    forms.forEach((f) => observer.observe(f));
    return () => {
      observer.disconnect();
      setFormInView(false);
    };
  }, [pathname]);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight });
  }, [turns, busy]);

  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();
    // Wake the answer service while the customer reads and types (no data is sent).
    fetch("/api/assistant", { method: "GET", cache: "no-store" }).catch(() => {});
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      requestAnimationFrame(() => launcherRef.current?.focus());
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  if (pathname.startsWith("/admin") || pathname.startsWith("/quote/")) return null;

  function close() {
    setOpen(false);
    // Return focus to the launcher for keyboard users.
    requestAnimationFrame(() => launcherRef.current?.focus());
  }

  async function send(raw: string) {
    const message = raw.trim().slice(0, 500);
    if (message.length < 2 || busy) return;
    setInput("");
    setTurns((t) => [...t, { role: "user", text: message }]);
    setBusy(true);
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 15000);
    const slowTimer = setTimeout(() => setSlow(true), 4000);
    try {
      const res = await fetch("/api/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message, vehicle, context: { part } }),
        signal: controller.signal,
      });
      let data: Reply | { error?: string } | null = null;
      try {
        data = (await res.json()) as Reply | { error?: string };
      } catch {
        data = null;
      }
      if (!res.ok || !data || !("text" in data)) {
        const serverMessage = data && "error" in data && typeof data.error === "string" ? data.error : "";
        throw new ShownError(serverMessage || `Sorry, I couldn't answer right now. Please call ${PHONE} or send a quote request.`);
      }
      setVehicle(data.vehicle ?? {});
      if (data.part) setPart(data.part);
      setTurns((t) => [...t, { role: "assistant", reply: data as Reply }]);
    } catch (err) {
      const text =
        err instanceof Error && err.name === "AbortError"
          ? `That took too long. Please try again, or call ${PHONE}.`
          : err instanceof ShownError
            ? err.message
            : `Sorry, I couldn't connect. Please check your connection and try again, or call ${PHONE}.`;
      setTurns((t) => [...t, { role: "error", text }]);
    } finally {
      clearTimeout(timer);
      clearTimeout(slowTimer);
      setSlow(false);
      setBusy(false);
    }
  }

  return (
    <div className="print:hidden">
      {!open && !formInView && (
        <button
          ref={launcherRef}
          type="button"
          onClick={() => setOpen(true)}
          aria-haspopup="dialog"
          className="fixed bottom-[calc(6.25rem+env(safe-area-inset-bottom))] left-3 z-40 flex min-h-12 items-center gap-2.5 rounded-full bg-navy-900 py-1.5 pl-2 pr-4 text-[15px] font-bold text-white shadow-[0_10px_30px_rgba(15,23,42,0.35)] ring-2 ring-brand-600 transition-colors hover:bg-navy-800 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-500 lg:bottom-6 lg:left-6"
        >
          <BrandLogo size={36} />
          <span>Need Help Finding a Part?</span>
        </button>
      )}
      {open && (
        <section
          role="dialog"
          aria-modal="false"
          aria-labelledby="assistant-title"
          className="fixed inset-x-2 bottom-[calc(6rem+env(safe-area-inset-bottom))] z-50 flex max-h-[min(70vh,560px)] flex-col overflow-hidden rounded-xl bg-white shadow-[0_18px_50px_rgba(15,23,42,0.3)] ring-1 ring-zinc-200 sm:left-4 sm:right-auto sm:w-[390px] lg:bottom-6 lg:left-6"
        >
          <header className="flex items-start justify-between gap-3 bg-navy-900 px-4 py-3 text-white border-b-4 border-brand-600">
            <div className="flex min-w-0 gap-3">
              <BrandLogo size={40} />
              <div className="min-w-0">
              <p id="assistant-title" className="text-sm font-bold">RockAutoTec Support</p>
              <p className="mt-0.5 text-[11px] leading-snug text-white/80">
                Automated, rule-based helper. Answers come only from pages on this website, not from a live AI model.
                A specialist confirms fitment, price and availability.
              </p>
              </div>
            </div>
            <button type="button" onClick={close} aria-label="Close RockAutoTec Support" className="rounded p-2 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">
              <X className="h-4 w-4" />
            </button>
          </header>
          <div ref={listRef} className="flex-1 space-y-3 overflow-y-auto px-4 py-3 text-sm" aria-live="polite">
            {turns.length === 0 && (
              <div className="space-y-3">
                <p className="text-zinc-700">
                  Ask about finding the right part, fitment checks, quotes, shipping or returns. For a specific part, include your
                  vehicle&apos;s year, make, model, trim and engine. Please don&apos;t share card numbers.
                </p>
                <div className="flex flex-wrap gap-2">
                  {QUICK.map((q) => (
                    <button key={q} type="button" onClick={() => send(q)} className="min-h-9 rounded-full border border-zinc-300 px-3 py-1.5 text-xs font-semibold text-zinc-800 hover:border-navy-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600">
                      {q}
                    </button>
                  ))}
                </div>
              </div>
            )}
            {turns.map((t, i) =>
              t.role === "user" ? (
                <p key={i} className="ml-8 whitespace-pre-wrap break-words rounded-lg bg-zinc-100 px-3 py-2 text-zinc-900">{t.text}</p>
              ) : t.role === "error" ? (
                <div key={i} className="rounded-lg bg-red-50 px-3 py-2 text-red-800">
                  <p>{t.text}</p>
                  <a href="tel:+18444083004" className="mt-1 inline-block font-semibold underline">Call {PHONE}</a>
                </div>
              ) : (
                <div key={i} className="mr-4 space-y-2 rounded-lg border border-zinc-200 px-3 py-2">
                  <p className="leading-relaxed text-zinc-800">{t.reply.text}</p>
                  {t.reply.sources.length > 0 && (
                    <p className="text-xs text-zinc-600">
                      From:{" "}
                      {t.reply.sources.map((s, j) => (
                        <span key={s.url + j}>
                          {j > 0 && " · "}
                          <Link href={s.url} className="font-semibold text-brand-700 underline">{s.title}</Link>
                        </span>
                      ))}
                    </p>
                  )}
                  <div className="flex flex-wrap gap-2">
                    {t.reply.actions.map((a, j) =>
                      a.href.startsWith("/") ? (
                        <Link
                          key={a.href + a.label}
                          href={a.href}
                          onClick={() => setOpen(false)}
                          className={`inline-flex min-h-9 items-center rounded-full px-3 py-1.5 text-xs font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy-900 ${
                            j === 0 ? "bg-brand-600 text-white hover:bg-brand-700" : "border border-zinc-300 text-zinc-800 hover:border-navy-900"
                          }`}
                        >
                          {a.label}
                        </Link>
                      ) : (
                        <a key={a.href + a.label} href={a.href} className="inline-flex min-h-9 items-center rounded-full border border-zinc-300 px-3 py-1.5 text-xs font-semibold text-zinc-800 hover:border-navy-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy-900">
                          {a.label}
                        </a>
                      ),
                    )}
                  </div>
                </div>
              ),
            )}
            {busy && <p className="text-xs text-zinc-500">{slow ? "Still looking, this can take a few seconds…" : "Looking that up…"}</p>}
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              send(input);
            }}
            className="flex gap-2 border-t border-zinc-200 p-2"
          >
            <label htmlFor="assistant-input" className="sr-only">Your question</label>
            <input
              id="assistant-input"
              ref={inputRef}
              name="assistant-question"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              maxLength={500}
              autoComplete="off"
              enterKeyHint="send"
              placeholder="e.g. Brake pads for a 2018 F-150 XLT"
              className="min-h-11 min-w-0 flex-1 rounded-md border border-zinc-300 px-3 py-2 text-base focus:border-navy-900 focus:outline-none sm:text-sm"
            />
            <button type="submit" disabled={busy || input.trim().length < 2} aria-label="Send question" className="min-h-11 min-w-11 rounded-md bg-brand-600 px-3 text-white hover:bg-brand-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy-900 disabled:bg-zinc-300">
              <Send className="mx-auto h-4 w-4" />
            </button>
          </form>
        </section>
      )}
    </div>
  );
}
