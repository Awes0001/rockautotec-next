import "server-only";
import { db } from "@/lib/server/db";

/**
 * Fixed-window rate limit stored in Postgres so it holds across serverless
 * instances. Returns true when the request is allowed.
 */
export async function rateLimit(key: string, limit: number, windowSeconds: number): Promise<boolean> {
  const [row] = await db()<{ hits: number }[]>`
    insert into rate_limits (key, window_start, hits)
    values (${key}, now(), 1)
    on conflict (key) do update set
      hits = case when rate_limits.window_start < now() - make_interval(secs => ${windowSeconds})
                  then 1 else rate_limits.hits + 1 end,
      window_start = case when rate_limits.window_start < now() - make_interval(secs => ${windowSeconds})
                          then now() else rate_limits.window_start end
    returning hits`;
  return row.hits <= limit;
}
