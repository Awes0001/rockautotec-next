// Applies db/migrations/*.sql in filename order, once each.
// Usage: npm run db:migrate   (reads the environment / .env.local)
//
// Uses DATABASE_URL_UNPOOLED (Neon's direct connection) when it is set, and
// falls back to DATABASE_URL. Migrations should not run through a
// transaction-mode pooler. Only the host and database name are printed —
// never the password or the full connection string.
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import postgres from "postgres";

const url = process.env.DATABASE_URL_UNPOOLED || process.env.DATABASE_URL;
if (!url) {
  console.error("DATABASE_URL_UNPOOLED or DATABASE_URL is not set.");
  process.exit(1);
}

let target;
let local;
try {
  const u = new URL(url);
  target = `${u.hostname}/${u.pathname.replace(/^\//, "") || "(default)"}`;
  local = ["localhost", "127.0.0.1", "::1", "[::1]"].includes(u.hostname);
} catch {
  console.error("The database connection string is not a valid URL.");
  process.exit(1);
}
console.log(`target database: ${target}${process.env.DATABASE_URL_UNPOOLED ? " (direct connection)" : ""}`);

const sql = postgres(url, { max: 1, prepare: false, ssl: local ? undefined : "require", onnotice: () => {} });
const dir = path.join(process.cwd(), "db", "migrations");
// Arbitrary constant: only one migration run may hold this lock at a time.
const LOCK_KEY = 4_215_337_001;

try {
  const [{ locked }] = await sql`select pg_try_advisory_lock(${LOCK_KEY}) as locked`;
  if (!locked) {
    console.error("Another migration run is in progress. Try again when it has finished.");
    process.exitCode = 1;
  } else {
    try {
      await sql`create table if not exists schema_migrations (
        name text primary key,
        applied_at timestamptz not null default now()
      )`;
      const applied = new Set((await sql`select name from schema_migrations`).map((r) => r.name));
      const files = (await readdir(dir)).filter((f) => f.endsWith(".sql")).sort();

      for (const file of files) {
        if (applied.has(file)) continue;
        const body = await readFile(path.join(dir, file), "utf8");
        await sql.begin(async (tx) => {
          await tx.unsafe(body);
          await tx`insert into schema_migrations (name) values (${file})`;
        });
        console.log(`applied ${file}`);
      }
      console.log("migrations up to date");
    } finally {
      await sql`select pg_advisory_unlock(${LOCK_KEY})`;
    }
  }
} catch (err) {
  console.error("migration failed:", err.message);
  process.exitCode = 1;
} finally {
  await sql.end();
}
