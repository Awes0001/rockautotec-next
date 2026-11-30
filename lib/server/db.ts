import "server-only";
import postgres from "postgres";

declare global {
  var __rockautotecSql: postgres.Sql | undefined;
}

export class DatabaseNotConfiguredError extends Error {
  constructor() {
    super("DATABASE_URL is not configured.");
  }
}

export function isDatabaseConfigured(): boolean {
  return Boolean(process.env.DATABASE_URL);
}

/** True for a database on this machine (local development and tests), which may run without TLS. */
function isLocalHost(url: string): boolean {
  try {
    const host = new URL(url).hostname;
    return host === "localhost" || host === "127.0.0.1" || host === "::1" || host === "[::1]";
  } catch {
    return false;
  }
}

/**
 * Shared Postgres client.
 *
 * - Use Neon's **pooled** connection string here (host contains `-pooler`).
 *   `prepare: false` keeps it compatible with that transaction-mode pooler.
 * - Remote databases always use TLS (`ssl: "require"`), even if the
 *   connection string omits `sslmode`.
 * - Serverless functions each hold their own small pool, so the default is 1
 *   connection on Vercel and 5 elsewhere (override with DATABASE_POOL_MAX).
 */
export function db(): postgres.Sql {
  const url = process.env.DATABASE_URL;
  if (!url) throw new DatabaseNotConfiguredError();
  if (!globalThis.__rockautotecSql) {
    const configuredMax = Number(process.env.DATABASE_POOL_MAX);
    globalThis.__rockautotecSql = postgres(url, {
      max: Number.isInteger(configuredMax) && configuredMax > 0 ? configuredMax : process.env.VERCEL ? 1 : 5,
      prepare: false,
      ssl: isLocalHost(url) ? undefined : "require",
      idle_timeout: 20,
      // Neon computes that scaled to zero take a moment to resume.
      connect_timeout: 15,
      onnotice: () => {},
    });
  }
  return globalThis.__rockautotecSql;
}
