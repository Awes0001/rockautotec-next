"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { MessageCircle, Send, X } from "lucide-react";

type Vehicle = { year?: string; make?: string; model?: string; engine?: string; trim?: string };
type Reply = {
  intent: string;
  text: string;
  sources: { title: string; url: string }[];
  actions: { label: string; href: string }[];
  escalate: boolean;
  vehicle: Vehicle;
};
type Turn = { role: "user"; text: string } | { role: "assistant"; reply: Reply } | { role: "error"; text: string };

/**
 * Website support assistant (rendered only when AI_SUPPORT_ASSISTANT=on; see app/layout.tsx).
 * Sends the question to /api/assistant and shows the grounded answer with its source pages and a
 * way to reach a person. Nothing is stored in the browser; closing the page clears the chat.
 */
export default function SupportAssistant() {
  const pathname = usePathname() ?? "";
  const [open, setOpen] = useState(false);
  const [turns, setTurns] = useState<Turn[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [vehicle, setVehicle] = useState<Vehicle>({});
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight });
  }, [turns, busy]);

  if (pathname.startsWith("/admin") || pathname.startsWith("/quote/")) return null;

  async function ask(e: React.FormEvent) {
    e.preventDefault();
    const message = input.trim();
    if (message.length < 2 || busy) return;
    setInput("");
    setTurns((t) => [...t, { role: "user", text: message }]);
    setBusy(true);
    try {
      const res = await fetch("/api/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message, vehicle }),
      });
      const data = (await res.json()) as Reply | { error: string };
      if (!res.ok || "error" in data) throw new Error("error" in data ? data.error : "Something went wrong.");
      setVehicle(data.vehicle ?? {});
      setTurns((t) => [...t, { role: "assistant", reply: data }]);
    } catch (err) {
      setTurns((t) => [
        ...t,
        { role: "error", text: err instanceof Error && err.message ? err.message : "Something went wrong. Please call 1-844-408-3004." },
      ]);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="print:hidden">
      {!open && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="fixed bottom-[calc(5rem+env(safe-area-inset-bottom))] left-4 z-40 flex items-center gap-2 rounded-full bg-white px-4 py-2.5 text-sm font-semibold text-navy-900 shadow-[0_8px_24px_rgba(15,23,42,0.18)] ring-1 ring-zinc-200 hover:ring-navy-900 lg:bottom-6 lg:left-6"
        >
          <MessageCircle className="h-4 w-4" /> Questions? Ask here
        </button>
      )}
      {open && (
        <section
          aria-label="Questions about ordering, fitment, shipping and returns"
          className="fixed inset-x-2 bottom-[calc(4.75rem+env(safe-area-inset-bottom))] z-50 flex max-h-[70vh] flex-col overflow-hidden rounded-xl bg-white shadow-[0_18px_50px_rgba(15,23,42,0.3)] ring-1 ring-zinc-200 sm:left-4 sm:right-auto sm:w-[380px] lg:bottom-6 lg:left-6"
        >
          <header className="flex items-center justify-between bg-navy-900 px-4 py-3 text-white">
            <div>
              <p className="text-sm font-bold">RockAutoTec help</p>
              <p className="text-[11px] text-white/70">Answers from our website. A specialist confirms fitment, price and availability.</p>
            </div>
            <button type="button" onClick={() => setOpen(false)} aria-label="Close" className="rounded p-1 hover:bg-white/10">
              <X className="h-4 w-4" />
            </button>
          </header>
          <div ref={listRef} className="flex-1 space-y-3 overflow-y-auto px-4 py-3 text-sm" aria-live="polite">
            {turns.length === 0 && (
              <p className="text-zinc-600">
                Ask about ordering, fitment checks, shipping, returns or warranty, or describe a symptom. Please don&apos;t share card
                numbers here.
              </p>
            )}
            {turns.map((t, i) =>
              t.role === "user" ? (
                <p key={i} className="ml-8 rounded-lg bg-zinc-100 px-3 py-2 text-zinc-900">{t.text}</p>
              ) : t.role === "error" ? (
                <p key={i} className="rounded-lg bg-red-50 px-3 py-2 text-red-800">{t.text}</p>
              ) : (
                <div key={i} className="mr-4 space-y-2 rounded-lg border border-zinc-200 px-3 py-2">
                  <p className="leading-relaxed text-zinc-800">{t.reply.text}</p>
                  {t.reply.sources.length > 0 && (
                    <p className="text-xs text-zinc-500">
                      From:{" "}
                      {t.reply.sources.map((s, j) => (
                        <span key={s.url}>
                          {j > 0 && " · "}
                          <Link href={s.url} className="font-semibold text-brand-700 underline">{s.title}</Link>
                        </span>
                      ))}
                    </p>
                  )}
                  <div className="flex flex-wrap gap-2">
                    {t.reply.actions.map((a) =>
                      a.href.startsWith("/") ? (
                        <Link key={a.href + a.label} href={a.href} onClick={() => setOpen(false)} className="rounded-full bg-brand-600 px-3 py-1 text-xs font-semibold text-white hover:bg-brand-700">
                          {a.label}
                        </Link>
                      ) : (
                        <a key={a.href + a.label} href={a.href} className="rounded-full border border-zinc-300 px-3 py-1 text-xs font-semibold text-zinc-800 hover:border-navy-900">
                          {a.label}
                        </a>
                      ),
                    )}
                  </div>
                </div>
              ),
            )}
            {busy && <p className="text-xs text-zinc-500">Looking that up…</p>}
          </div>
          <form onSubmit={ask} className="flex gap-2 border-t border-zinc-200 p-2">
            <label htmlFor="assistant-input" className="sr-only">Your question</label>
            <input
              id="assistant-input"
              name="assistant-question"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              maxLength={500}
              autoComplete="off"
              placeholder="e.g. Can I return a part I don't need?"
              className="min-w-0 flex-1 rounded-md border border-zinc-300 px-3 py-2 text-sm focus:border-navy-900 focus:outline-none"
            />
            <button type="submit" disabled={busy || input.trim().length < 2} aria-label="Send" className="rounded-md bg-navy-900 px-3 text-white disabled:opacity-40">
              <Send className="h-4 w-4" />
            </button>
          </form>
        </section>
      )}
    </div>
  );
}
