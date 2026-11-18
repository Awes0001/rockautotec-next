import "server-only";
import { createHash, randomBytes, randomInt } from "node:crypto";

/** 256-bit URL-safe random token (used for quote links and staff sessions). */
export function newToken(): string {
  return randomBytes(32).toString("base64url");
}

/** Tokens are stored only as SHA-256 hashes, so a database leak does not expose live links or sessions. */
export function hashToken(token: string): string {
  return createHash("sha256").update(token).digest("hex");
}

const REF_ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

function randomCode(length: number): string {
  let out = "";
  for (let i = 0; i < length; i++) out += REF_ALPHABET[randomInt(REF_ALPHABET.length)];
  return out;
}

/** Human-readable references, e.g. RQ-7K2M9P (request), Q-X4H8N2 (quote), RAT-2026-K7M2Q9 (order). */
export function requestReference(): string {
  return `RQ-${randomCode(6)}`;
}

export function quoteNumber(): string {
  return `Q-${randomCode(6)}`;
}

export function orderNumber(): string {
  return `RAT-${new Date().getUTCFullYear()}-${randomCode(6)}`;
}
