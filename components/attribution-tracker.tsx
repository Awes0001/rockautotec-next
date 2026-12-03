"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import {
  ATTRIBUTION_STORAGE_KEY,
  attributionAllowed,
  captureVisit,
  nextVisit,
  sanitizeAttribution,
  type StoredVisit,
} from "@/lib/attribution";

/** False when the browser sends the Global Privacy Control signal (see lib/attribution.ts). */
function allowed(): boolean {
  return attributionAllowed(typeof navigator === "undefined" ? undefined : (navigator as { globalPrivacyControl?: unknown }));
}

/** Removes the stored visit. Never throws. */
export function clearStoredVisit() {
  try {
    window.localStorage.removeItem(ATTRIBUTION_STORAGE_KEY);
  } catch {
    // Storage blocked: nothing stored to clear.
  }
}

/** Reads the stored visit, or null if missing, unreadable, storage is blocked or GPC is on. */
export function readStoredVisit(): StoredVisit | null {
  if (!allowed()) return null;
  try {
    const raw = JSON.parse(window.localStorage.getItem(ATTRIBUTION_STORAGE_KEY) ?? "null");
    const a = sanitizeAttribution(raw);
    return a && typeof raw?.seenAt === "number" ? { ...a, seenAt: raw.seenAt } : null;
  } catch {
    return null;
  }
}

function writeStoredVisit(visit: StoredVisit) {
  try {
    window.localStorage.setItem(ATTRIBUTION_STORAGE_KEY, JSON.stringify(visit));
  } catch {
    // Storage blocked (private mode, settings): attribution is simply not recorded.
  }
}

/**
 * Remembers how this visit reached the site (see lib/attribution.ts) so the quote request form can
 * send it. Renders nothing. Skips private quotation links and the staff dashboard, and does nothing
 * (removing any earlier entry) when the browser sends the Global Privacy Control signal.
 */
export default function AttributionTracker() {
  const pathname = usePathname() ?? "";
  const loaded = useRef(false);

  useEffect(() => {
    if (!allowed()) {
      clearStoredVisit();
      return;
    }
    if (pathname.startsWith("/quote/") || pathname.startsWith("/admin")) return;
    const now = Date.now();
    if (!loaded.current) {
      // Full page load: document.referrer is the real referrer for this load.
      loaded.current = true;
      writeStoredVisit(nextVisit(readStoredVisit(), captureVisit(window.location.href, document.referrer), now));
      return;
    }
    // In-app navigation: same visit, just keep it fresh (unless it was cleared after a request).
    const stored = readStoredVisit();
    if (stored) writeStoredVisit({ ...stored, seenAt: now });
  }, [pathname]);

  return null;
}
