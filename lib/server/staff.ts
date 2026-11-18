import "server-only";
import { db } from "@/lib/server/db";
import { audit } from "@/lib/server/audit";
import type { StaffUser } from "@/lib/server/auth";
import type { RequestMeta } from "@/lib/server/request";
import type { Result } from "@/lib/server/quotes";
import { hashPassword, passwordProblem } from "@/lib/server/password.mjs";
import { isRole, type Role } from "@/lib/roles";
import { EMAIL_RE, clean } from "@/lib/validation";

function parseRoles(form: FormData): Role[] {
  return form.getAll("roles").map(String).filter(isRole);
}

export async function createStaff(actor: StaffUser, form: FormData, meta: RequestMeta): Promise<Result> {
  const email = clean(form.get("email"), 254).toLowerCase();
  const fullName = clean(form.get("fullName"), 120);
  const password = typeof form.get("password") === "string" ? String(form.get("password")) : "";
  const roles = parseRoles(form);
  if (!EMAIL_RE.test(email) || !fullName) return { ok: false, error: "Enter the agent's name and a valid email." };
  if (!roles.length) return { ok: false, error: "Choose at least one role." };
  const problem = passwordProblem(password);
  if (problem) return { ok: false, error: problem };
  try {
    await db().begin(async (tx) => {
      const [row] = await tx<{ id: string }[]>`
        insert into staff_users (email, full_name, password_hash, roles)
        values (${email}, ${fullName}, ${await hashPassword(password)}, ${roles})
        returning id`;
      await audit({ actorType: "staff", actorId: actor.id, actorLabel: actor.email, action: "staff.created", entityType: "staff_user", entityId: row.id, details: { email, roles }, ip: meta.ip }, tx);
    });
  } catch (err) {
    if ((err as { code?: string }).code === "23505") return { ok: false, error: "A staff account with that email already exists." };
    throw err;
  }
  return { ok: true, value: undefined };
}

export async function updateStaff(actor: StaffUser, id: string, form: FormData, meta: RequestMeta): Promise<Result> {
  const roles = parseRoles(form);
  const active = form.get("active") === "on";
  if (!roles.length) return { ok: false, error: "Choose at least one role." };
  if (id === actor.id && (!active || !roles.includes("owner"))) {
    return { ok: false, error: "You can't remove your own Owner role or deactivate yourself." };
  }
  return db().begin(async (tx) => {
    const [before] = await tx<{ roles: Role[]; active: boolean }[]>`select roles, active from staff_users where id = ${id} for update`;
    if (!before) return { ok: false, error: "Staff account not found." };
    if (before.roles.includes("owner") && (!roles.includes("owner") || !active)) {
      const [{ n }] = await tx<{ n: number }[]>`select count(*)::int as n from staff_users where active and 'owner' = any(roles) and id <> ${id}`;
      if (n === 0) return { ok: false, error: "At least one active Owner account is required." };
    }
    await tx`update staff_users set roles = ${roles}, active = ${active}, updated_at = now() where id = ${id}`;
    if (!active) await tx`update staff_sessions set revoked_at = now() where staff_id = ${id} and revoked_at is null`;
    await audit({ actorType: "staff", actorId: actor.id, actorLabel: actor.email, action: "staff.updated", entityType: "staff_user", entityId: id, details: { before, after: { roles, active } }, ip: meta.ip }, tx);
    return { ok: true, value: undefined };
  });
}

export async function resetStaffPassword(actor: StaffUser, id: string, form: FormData, meta: RequestMeta): Promise<Result> {
  const password = typeof form.get("password") === "string" ? String(form.get("password")) : "";
  const problem = passwordProblem(password);
  if (problem) return { ok: false, error: problem };
  await db().begin(async (tx) => {
    await tx`update staff_users set password_hash = ${await hashPassword(password)}, failed_logins = 0, locked_until = null, updated_at = now() where id = ${id}`;
    // Sign the account out everywhere so the old password's sessions stop working.
    await tx`update staff_sessions set revoked_at = now() where staff_id = ${id} and revoked_at is null`;
    await audit({ actorType: "staff", actorId: actor.id, actorLabel: actor.email, action: "staff.password_reset", entityType: "staff_user", entityId: id, ip: meta.ip }, tx);
  });
  return { ok: true, value: undefined };
}
