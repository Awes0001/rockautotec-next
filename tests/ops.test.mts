import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";

const ROOT = join(import.meta.dirname, "..");
const read = (f: string) => readFileSync(join(ROOT, f), "utf8");

test("database usage: review pages are static (built at deploy time) and moderation still calls revalidatePath", () => {
  assert.match(read("app/page.tsx"), /export const revalidate = false;/);
  const reviews = read("app/reviews/page.tsx");
  assert.match(reviews, /export const revalidate = false;/);
  assert.doesNotMatch(reviews, /force-dynamic/);
  const actions = read("app/admin/actions.ts");
  assert.match(actions, /revalidatePath\("\/reviews"\)/);
  assert.match(actions, /revalidatePath\("\/"\)/);
});

test("uptime workflow: every 15 minutes, never touches database-backed paths", () => {
  const wf = read(".github/workflows/uptime.yml");
  assert.match(wf, /cron: "\*\/15 \* \* \* \*"/);
  assert.match(wf, /permissions:\s*\n\s*contents: read/);
  // The form APIs refuse posts without a trusted Origin (403), so the check must send one.
  assert.equal((wf.match(/-H "Origin: \$SITE"/g) ?? []).length, 2);
  for (const path of ["/reviews", "/admin", "/quote/", "/orders", "/api/reviews", "/api/assistant"]) {
    assert.ok(!wf.includes(`$SITE${path}`), `uptime check must not call ${path}`);
  }
  // Empty form posts are rejected by validation before any database call.
  for (const route of ["app/api/availability-request/route.ts", "app/api/contact/route.ts"]) {
    const src = read(route);
    assert.ok(src.indexOf("status: 400") < src.indexOf("isDatabaseConfigured()"), `${route}: validation runs before the database`);
  }
});
