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

/**
 * Shared Postgres client. `prepare: false` keeps it compatible with
 * transaction-mode connection poolers (Supabase pooler, Neon, PgBouncer)
 * used by serverless deployments.
 */
export function db(): postgres.Sql {
  const url = process.env.DATABASE_URL;
  if (!url) throw new DatabaseNotConfiguredError();
  if (!globalThis.__rockautotecSql) {
    globalThis.__rockautotecSql = postgres(url, {
      max: Number(process.env.DATABASE_POOL_MAX ?? 5),
      prepare: false,
      idle_timeout: 20,
      connect_timeout: 10,
      onnotice: () => {},
    });
  }
  return globalThis.__rockautotecSql;
}
