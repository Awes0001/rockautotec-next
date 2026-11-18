import { requireStaff } from "@/lib/server/auth";
import { db } from "@/lib/server/db";
import { ROLES, ROLE_LABELS, type Role } from "@/lib/roles";
import { createStaffAction, resetStaffPasswordAction, updateStaffAction } from "@/app/admin/actions";
import ActionForm from "@/components/admin/action-form";
import { Badge, Field, PageTitle, Panel, fmtDate } from "@/components/admin/ui";

export const metadata = { title: "Agents" };

function RoleChecks({ selected = [] }: { selected?: Role[] }) {
  return (
    <fieldset className="grid grid-cols-2 gap-2 text-sm">
      <legend className="field-label">Roles</legend>
      {ROLES.map((r) => (
        <label key={r} className="flex items-center gap-2">
          <input type="checkbox" name="roles" value={r} defaultChecked={selected.includes(r)} className="h-4 w-4 accent-brand-600" />
          {ROLE_LABELS[r]}
        </label>
      ))}
    </fieldset>
  );
}

export default async function StaffPage() {
  const me = await requireStaff("staff.manage");
  const rows = await db()<{ id: string; email: string; full_name: string; roles: Role[]; active: boolean; last_login_at: Date | null; locked: boolean }[]>`
    select id, email, full_name, roles, active, last_login_at, coalesce(locked_until > now(), false) as locked
    from staff_users order by active desc, full_name`;
  return (
    <>
      <PageTitle title="Agents & roles" />
      <div className="grid gap-6 xl:grid-cols-3">
        <div className="space-y-4 xl:col-span-2">
          {rows.map((s) => (
            <Panel key={s.id}>
              <div className="mb-3 flex flex-wrap items-center gap-2">
                <p className="font-bold">{s.full_name}</p>
                <span className="text-sm text-zinc-600">{s.email}</span>
                {!s.active && <Badge tone="red">Deactivated</Badge>}
                {s.locked && <Badge tone="amber">Locked (failed sign-ins)</Badge>}
                {s.id === me.id && <Badge tone="blue">You</Badge>}
                <span className="ml-auto text-xs text-zinc-500">Last sign-in: {fmtDate(s.last_login_at)}</span>
              </div>
              <div className="grid gap-6 md:grid-cols-2">
                <ActionForm action={updateStaffAction} submitLabel="Save roles" variant="dark">
                  <input type="hidden" name="id" value={s.id} />
                  <RoleChecks selected={s.roles} />
                  <label className="flex items-center gap-2 text-sm">
                    <input type="checkbox" name="active" defaultChecked={s.active} className="h-4 w-4 accent-brand-600" /> Active
                  </label>
                </ActionForm>
                <ActionForm action={resetStaffPasswordAction} submitLabel="Reset password" variant="outline" resetOnSuccess>
                  <input type="hidden" name="id" value={s.id} />
                  <Field label="New temporary password">
                    <input name="password" type="password" required minLength={12} autoComplete="new-password" className="field" />
                  </Field>
                </ActionForm>
              </div>
            </Panel>
          ))}
        </div>
        <Panel title="Add an agent">
          <ActionForm action={createStaffAction} submitLabel="Create account" resetOnSuccess>
            <Field label="Full name"><input name="fullName" required maxLength={120} className="field" /></Field>
            <Field label="Email"><input name="email" type="email" required maxLength={254} className="field" /></Field>
            <Field label="Temporary password (12+ chars, letters & numbers)"><input name="password" type="password" required minLength={12} autoComplete="new-password" className="field" /></Field>
            <RoleChecks selected={["sales"]} />
          </ActionForm>
          <div className="mt-6 space-y-1 text-xs text-zinc-600">
            <p><strong>Owner / Admin:</strong> everything, including agents and the audit log.</p>
            <p><strong>Sales Agent:</strong> requests, customers, quotations, SMS consent.</p>
            <p><strong>Payment Agent:</strong> record verified payments/refunds, confirm or cancel orders.</p>
            <p><strong>Order / Shipping Agent:</strong> fulfilment status and tracking.</p>
          </div>
        </Panel>
      </div>
    </>
  );
}
