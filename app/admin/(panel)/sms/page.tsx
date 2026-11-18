import { requireStaff } from "@/lib/server/auth";
import { db } from "@/lib/server/db";
import ConsentForm from "@/components/admin/consent-form";
import { Badge, PageTitle, Panel, RowLink, Table, Td, fmtDate } from "@/components/admin/ui";

export const metadata = { title: "SMS Consent" };

export default async function SmsConsentPage() {
  await requireStaff("sms.record");
  const rows = await db()<
    { id: string; phone_e164: string; status: string; method: string; source: string; consent_version: string | null; created_at: Date; ip: string | null; customer_id: string | null; name: string | null; by: string | null; notes: string | null }[]
  >`
    select e.id, e.phone_e164, e.status, e.method, e.source, e.consent_version, e.created_at, e.ip, e.customer_id, e.notes,
           c.first_name || ' ' || c.last_name as name, s.full_name as by
    from sms_consent_events e
    left join customers c on c.id = e.customer_id
    left join staff_users s on s.id = e.recorded_by
    order by e.created_at desc limit 300`;
  return (
    <>
      <PageTitle title="SMS consent ledger" />
      <p className="mb-6 max-w-3xl text-sm text-zinc-600">
        Every opt-in and opt-out is recorded here permanently. A number&apos;s current status is its most recent entry.
        Only text customers whose latest entry is <strong>opted in</strong>, and only for customer care, delivery,
        order updates and conversational support — never marketing. Log STOP replies received in RingCentral as opt-outs.
      </p>
      <div className="grid gap-6 xl:grid-cols-3">
        <div className="xl:col-span-2">
          <Table head={["When", "Number", "Status", "Method / source", "Customer", "Recorded by"]} empty={rows.length === 0}>
            {rows.map((r) => (
              <tr key={r.id}>
                <Td>{fmtDate(r.created_at)}</Td>
                <Td className="font-mono">{r.phone_e164}</Td>
                <Td><Badge tone={r.status === "opted_in" ? "green" : "red"}>{r.status === "opted_in" ? "Opted in" : "Opted out"}</Badge></Td>
                <Td>
                  {r.method.replace("_", " ")}
                  <p className="text-xs text-zinc-500">{r.source}{r.consent_version ? ` · wording ${r.consent_version}` : ""}{r.ip ? ` · IP ${r.ip}` : ""}</p>
                  {r.notes && <p className="text-xs text-zinc-500">{r.notes}</p>}
                </Td>
                <Td>{r.customer_id ? <RowLink href={`/admin/customers/${r.customer_id}`}>{r.name}</RowLink> : "—"}</Td>
                <Td>{r.by ?? "Customer (online)"}</Td>
              </tr>
            ))}
          </Table>
        </div>
        <Panel title="Record consent from a call">
          <ConsentForm />
        </Panel>
      </div>
    </>
  );
}
