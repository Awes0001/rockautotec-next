import { requireStaff } from "@/lib/server/auth";
import { db } from "@/lib/server/db";
import { isUuid } from "@/lib/server/quotes";
import { createQuoteAction } from "@/app/admin/actions";
import QuoteForm, { type QuoteFormValues } from "@/components/admin/quote-form";
import { PageTitle } from "@/components/admin/ui";

export const metadata = { title: "New quote" };

type Props = { searchParams: Promise<{ request?: string; customer?: string }> };

function inDays(days: number): string {
  return new Date(Date.now() + days * 86_400_000).toISOString().slice(0, 10);
}

export default async function NewQuotePage({ searchParams }: Props) {
  await requireStaff("quotes.edit");
  const { request, customer } = await searchParams;
  let values: QuoteFormValues = { quantity: 1, expiresOn: inDays(7) };

  if (request && isUuid(request)) {
    const [r] = await db()<
      { id: string; part_requested: string; first_name: string; last_name: string; email: string; phone: string | null; year: string | null; make: string | null; model: string | null; trim: string | null; engine: string | null; vin: string | null }[]
    >`
      select r.id, r.part_requested, c.first_name, c.last_name, c.email, c.phone, v.year, v.make, v.model, v.trim, v.engine, v.vin
      from quote_requests r join customers c on c.id = r.customer_id
      left join customer_vehicles v on v.id = r.vehicle_id where r.id = ${request}`;
    if (r) {
      values = {
        ...values, requestId: r.id, firstName: r.first_name, lastName: r.last_name, email: r.email, phone: r.phone ?? "",
        partName: r.part_requested.slice(0, 200), vehicleYear: r.year ?? "", vehicleMake: r.make ?? "", vehicleModel: r.model ?? "",
        vehicleTrim: r.trim ?? "", vehicleEngine: r.engine ?? "", vin: r.vin ?? "",
      };
    }
  } else if (customer && isUuid(customer)) {
    const [c] = await db()<{ first_name: string; last_name: string; email: string; phone: string | null }[]>`
      select first_name, last_name, email, phone from customers where id = ${customer}`;
    if (c) values = { ...values, firstName: c.first_name, lastName: c.last_name, email: c.email, phone: c.phone ?? "" };
  }

  return (
    <>
      <PageTitle title="New quotation" />
      <p className="mb-6 max-w-3xl text-sm text-zinc-600">
        The quote is saved as a draft. Nothing is sent to the customer until you generate a link on the next screen.
      </p>
      <QuoteForm action={createQuoteAction} values={values} submitLabel="Save draft quote" />
    </>
  );
}
