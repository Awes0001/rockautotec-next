// Creates a staff account (use this to bootstrap the first Owner).
// Usage:
//   npm run staff:create -- --email owner@rockautotec.com --name "Jane Doe" --roles owner
// The password is read from the STAFF_PASSWORD environment variable or
// prompted for interactively, so it never lands in shell history.
import { createInterface } from "node:readline/promises";
import { parseArgs } from "node:util";
import postgres from "postgres";
import { hashPassword, passwordProblem } from "../lib/server/password.mjs";

const VALID_ROLES = ["owner", "sales", "payment", "shipping"];

const { values } = parseArgs({
  options: {
    email: { type: "string" },
    name: { type: "string" },
    roles: { type: "string", default: "owner" },
  },
});

if (!values.email || !values.name) {
  console.error('Usage: npm run staff:create -- --email <email> --name "<full name>" --roles owner[,sales,...]');
  process.exit(1);
}
const roles = values.roles.split(",").map((r) => r.trim()).filter(Boolean);
if (!roles.length || roles.some((r) => !VALID_ROLES.includes(r))) {
  console.error(`Roles must be a comma-separated list of: ${VALID_ROLES.join(", ")}`);
  process.exit(1);
}
// Prefer Neon's direct connection for scripts; fall back to DATABASE_URL.
const databaseUrl = process.env.DATABASE_URL_UNPOOLED || process.env.DATABASE_URL;
if (!databaseUrl) {
  console.error("DATABASE_URL_UNPOOLED or DATABASE_URL is not set.");
  process.exit(1);
}
const isLocalDb = ["localhost", "127.0.0.1", "::1", "[::1]"].includes(new URL(databaseUrl).hostname);

let password = process.env.STAFF_PASSWORD;
if (!password) {
  const rl = createInterface({ input: process.stdin, output: process.stdout });
  password = await rl.question("Password (min 12 chars, letters + numbers): ");
  rl.close();
}
const problem = passwordProblem(password);
if (problem) {
  console.error(problem);
  process.exit(1);
}

const sql = postgres(databaseUrl, { max: 1, prepare: false, ssl: isLocalDb ? undefined : "require", onnotice: () => {} });
try {
  const [row] = await sql`
    insert into staff_users (email, full_name, password_hash, roles)
    values (${values.email.trim().toLowerCase()}, ${values.name.trim()}, ${await hashPassword(password)}, ${roles})
    returning id`;
  await sql`
    insert into audit_logs (actor_type, actor_label, action, entity_type, entity_id, details)
    values ('system', 'create-staff script', 'staff.created', 'staff_user', ${row.id}, ${sql.json({ email: values.email, roles })})`;
  console.log(`Created staff account ${values.email} with roles: ${roles.join(", ")}`);
} catch (err) {
  console.error(err.code === "23505" ? "A staff account with that email already exists." : err.message);
  process.exitCode = 1;
} finally {
  await sql.end();
}
