import { requireStaff } from "@/lib/server/auth";
import { db } from "@/lib/server/db";
import ConsentForm from "@/components/admin/consent-form";
import ReplyConfirmationForm from "@/components/admin/reply-confirmation-form";
import { Badge, PageTitle, Panel, RowLink, Table, Td, fmtDate } from "@/components/admin/ui";
import { SMS_CONFIRMATION_REQUEST, SMS_CONFIRMATION_WINDOW_DAYS, smsStatusLabel } from "@/lib/sms-consent";
import { formatCentral } from "@/lib/central-time";

export const metadata = { title: "SMS Consent" };

export default async function SmsConsentPage() {
  await requireStaff("sms.record");
  const sql = db();
  const [rows, pending] = await Promise.all([
    sql<{
      id: string; phone_e164: string; status: string; method: string; source: string; consent_version: string | null;
      created_at: Date; ip: string | null; customer_id: string | null; name: string | null; by: string | null; notes: string | null;
      reply_text: string | null; reply_received_at: Date | null; reply_reference: string | null;
    }[]>`
      select e.id, e.phone_e164, e.status, e.method, e.source, e.consent_version, e.created_at, e.ip, e.customer_id, e.notes,
             e.reply_text, e.reply_received_at, e.reply_reference,
             c.first_name || ' ' || c.last_name as name, s.full_name as by
      from sms_consent_events e
      left join customers c on c.id = e.customer_id
      left join staff_users s on s.id = e.recorded_by
      order by e.created_at desc limit 300`,
    // Numbers whose most recent entry is a web opt-in still waiting for the customer's YES.
    sql<{ phone_e164: string; created_at: Date; source: string; customer_id: string | null; name: string | null; expired: boolean }[]>`
      with latest as (
        select distinct on (phone_e164) phone_e164, status, created_at, source, customer_id
        from sms_consent_events
        order by phone_e164, created_at desc, id desc
      )
      select l.phone_e164, l.created_at, l.source, l.customer_id, c.first_name || ' ' || c.last_name as name,
             l.created_at < now() - make_interval(days => ${SMS_CONFIRMATION_WINDOW_DAYS}) as expired
      from latest l left join customers c on c.id = l.customer_id
      where l.status = 'pending_confirmation'
      order by l.created_at desc`,
  ]);

  return (
    <>
      <PageTitle title="SMS consent ledger" />
      <div className="mb-6 max-w-3xl space-y-2 text-sm text-zinc-600">
        <p>
          Every opt-in, confirmation and opt-out is recorded here permanently. A number&apos;s current status is its most recent entry.
          Only text numbers whose latest entry is <strong>opted in</strong>, and only for customer care, delivery, order updates and
          conversational support — never marketing. Log STOP replies received in RingCentral as opt-outs.
        </p>
        <p>
          <strong>Website opt-ins need confirmation.</strong> A box ticked online is <em>pending</em> until the customer replies YES to
          the confirmation text below. Until then, send that one confirmation text only — no order updates or other messages.
        </p>
      </div>

      <Panel title={`Awaiting confirmation (${pending.length})`}>
        <div className="mb-4 rounded-md bg-zinc-50 p-3 text-xs text-zinc-700">
          <p className="font-bold text-zinc-900">Send this exact text once from RingCentral to each pending number:</p>
          <p className="mt-1 italic">&ldquo;{SMS_CONFIRMATION_REQUEST}&rdquo;</p>
          <p className="mt-2">
            When the customer replies YES, record it with the reply form on this page. No reply, or any other reply, means the
            number stays unconfirmed. Opt-ins older than {SMS_CONFIRMATION_WINDOW_DAYS} days can no longer be confirmed.
          </p>
        </div>
        {pending.length === 0 ? (
          <p className="text-sm text-zinc-600">No numbers are waiting for confirmation.</p>
        ) : (
          <ul className="divide-y divide-zinc-100 text-sm">
            {pending.map((p) => (
              <li key={p.phone_e164} className="flex flex-wrap items-center gap-x-3 gap-y-1 py-2">
                <span className="font-mono">{p.phone_e164}</span>
                {p.expired ? <Badge tone="red">Expired — customer must opt in again</Badge> : <Badge tone="amber">Pending — do not text</Badge>}
                <span className="text-xs text-zinc-500">opted in online {fmtDate(p.created_at)} · {p.source}</span>
                {p.customer_id && <RowLink href={`/admin/customers/${p.customer_id}`}>{p.name}</RowLink>}
              </li>
            ))}
          </ul>
        )}
      </Panel>

      <div className="mt-6 grid gap-6 xl:grid-cols-3">
        <div className="xl:col-span-2">
          <Table head={["When", "Number", "Status", "Method / source", "Customer", "Recorded by"]} empty={rows.length === 0}>
            {rows.map((r) => {
              const s = smsStatusLabel(r.status);
              return (
                <tr key={r.id}>
                  <Td>{fmtDate(r.created_at)}</Td>
                  <Td className="font-mono">{r.phone_e164}</Td>
                  <Td><Badge tone={s.tone}>{s.label}</Badge></Td>
                  <Td>
                    {r.method === "sms_reply" ? "confirmed by text reply" : r.method.replace("_", " ")}
                    <p className="text-xs text-zinc-500">{r.source}{r.consent_version ? ` · wording ${r.consent_version}` : ""}{r.ip ? ` · IP ${r.ip}` : ""}</p>
                    {r.reply_text && r.reply_received_at && (
                      <p className="text-xs text-zinc-700">
                        Reply &ldquo;{r.reply_text}&rdquo; received {formatCentral(r.reply_received_at)}
                        {r.reply_reference ? ` · RingCentral ref ${r.reply_reference}` : ""}
                      </p>
                    )}
                    {r.notes && <p className="text-xs text-zinc-500">{r.notes}</p>}
                  </Td>
                  <Td>{r.customer_id ? <RowLink href={`/admin/customers/${r.customer_id}`}>{r.name}</RowLink> : "—"}</Td>
                  <Td>{r.by ?? "Customer (online)"}</Td>
                </tr>
              );
            })}
          </Table>
        </div>
        <div className="space-y-6">
          <Panel title="Record a YES reply">
            <ReplyConfirmationForm />
          </Panel>
          <Panel title="Record consent from a call">
            <ConsentForm />
          </Panel>
        </div>
      </div>
    </>
  );
}
