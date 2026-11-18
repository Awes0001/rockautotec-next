import { redirect } from "next/navigation";
import { quoteHref } from "@/lib/quote";

type Props = { searchParams: Promise<{ part?: string; year?: string; make?: string; model?: string }> };

/** Legacy query-string part links now go straight to the quote form, prefilled. */
export default async function LegacyPartPage({ searchParams }: Props) {
  const { part = "", year, make, model } = await searchParams;
  redirect(quoteHref({ name: part, year, make, model }));
}
