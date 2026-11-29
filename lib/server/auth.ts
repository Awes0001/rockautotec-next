import "server-only";
import { cache } from "react";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { db } from "@/lib/server/db";
import { audit } from "@/lib/server/audit";
import { rateLimit } from "@/lib/server/rate-limit";
import { requestMeta } from "@/lib/server/request";
import { hashToken, newToken } from "@/lib/server/tokens";
import { verifyPassword } from "@/lib/server/password.mjs";
import { can, type Permission, type Role } from "@/lib/roles";

const SESSION_HOURS = 12;
const MAX_FAILED_LOGINS = 8;
const LOCK_MINUTES = 15;
// Verified against when the email is unknown so response timing doesn't reveal which accounts exist.
const DUMMY_HASH =
  "scrypt$16384$8$1$AAAAAAAAAAAAAAAAAAAAAA==$AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA==";

export const SESSION_COOKIE = process.env.NODE_ENV === "production" ? "__Host-rat_staff" : "rat_staff";

export interface StaffUser {
  id: string;
  email: string;
  fullName: string;
  roles: Role[];
}

export type LoginResult = { ok: true } | { ok: false; error: string };

export async function login(email: string, password: string): Promise<LoginResult> {
  const meta = await requestMeta();
  const normalized = email.trim().toLowerCase();
  const generic = { ok: false as const, error: "Incorrect email or password." };

  if (
    !(await rateLimit(`login:ip:${meta.ip}`, 20, 15 * 60)) ||
    !(await rateLimit(`login:email:${normalized}`, 10, 15 * 60))
  ) {
    return { ok: false, error: "Too many sign-in attempts. Please wait 15 minutes and try again." };
  }

  const sql = db();
  const [user] = await sql<
    { id: string; email: string; password_hash: string; active: boolean; locked: boolean }[]
  >`select id, email, password_hash, active, coalesce(locked_until > now(), false) as locked
    from staff_users where lower(email) = ${normalized}`;

  const valid = await verifyPassword(password, user?.password_hash ?? DUMMY_HASH);

  if (!user || !user.active) {
    await audit({ actorType: "system", action: "staff.login_failed", details: { email: normalized }, ip: meta.ip });
    return generic;
  }
  if (user.locked) {
    // Same message as a wrong password, so the response doesn't reveal which emails are staff accounts.
    await audit({ actorType: "staff", actorId: user.id, action: "staff.login_locked", ip: meta.ip });
    return generic;
  }
  if (!valid) {
    // Once a lock has expired the count starts again from 1, so a single typo
    // after the lock doesn't immediately re-lock the account.
    await sql`
      update staff_users set
        failed_logins = case when locked_until <= now() then 1 else failed_logins + 1 end,
        locked_until = case
          when (case when locked_until <= now() then 1 else failed_logins + 1 end) >= ${MAX_FAILED_LOGINS}
            then now() + make_interval(mins => ${LOCK_MINUTES})
          when locked_until <= now() then null
          else locked_until end
      where id = ${user.id}`;
    await audit({ actorType: "staff", actorId: user.id, action: "staff.login_failed", ip: meta.ip });
    return generic;
  }

  const token = newToken();
  await sql.begin(async (tx) => {
    await tx`update staff_users set failed_logins = 0, locked_until = null, last_login_at = now() where id = ${user.id}`;
    await tx`
      insert into staff_sessions (staff_id, token_hash, expires_at, ip, user_agent)
      values (${user.id}, ${hashToken(token)}, now() + make_interval(hours => ${SESSION_HOURS}), ${meta.ip}, ${meta.userAgent})`;
    await audit({ actorType: "staff", actorId: user.id, actorLabel: user.email, action: "staff.login", ip: meta.ip }, tx);
  });

  (await cookies()).set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_HOURS * 3600,
  });
  return { ok: true };
}

export async function logout(): Promise<void> {
  const jar = await cookies();
  const token = jar.get(SESSION_COOKIE)?.value;
  if (token) {
    const [row] = await db()<{ staff_id: string }[]>`
      update staff_sessions set revoked_at = now()
      where token_hash = ${hashToken(token)} and revoked_at is null
      returning staff_id`;
    if (row) await audit({ actorType: "staff", actorId: row.staff_id, action: "staff.logout" });
  }
  jar.delete(SESSION_COOKIE);
}

/** The signed-in staff member for this request, or null. Deduplicated per request. */
export const getCurrentStaff = cache(async (): Promise<StaffUser | null> => {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  if (!token || token.length > 100) return null;
  const [row] = await db()<{ id: string; email: string; full_name: string; roles: Role[] }[]>`
    select u.id, u.email, u.full_name, u.roles
    from staff_sessions s
    join staff_users u on u.id = s.staff_id
    where s.token_hash = ${hashToken(token)}
      and s.revoked_at is null
      and s.expires_at > now()
      and u.active`;
  return row ? { id: row.id, email: row.email, fullName: row.full_name, roles: row.roles } : null;
});

/**
 * Gate for admin pages and server actions. Redirects to the login page when
 * signed out and to the access-denied page when the role lacks permission.
 */
export async function requireStaff(permission: Permission): Promise<StaffUser> {
  const staff = await getCurrentStaff();
  if (!staff) redirect("/admin/login");
  if (!can(staff.roles, permission)) redirect("/admin/denied");
  return staff;
}
