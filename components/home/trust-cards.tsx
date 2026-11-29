import { FileText, Phone, ScanLine } from "lucide-react";
import { TRUST_CARDS } from "@/lib/home-content";

const ICONS = { scan: ScanLine, quote: FileText, phone: Phone } as const;

/** Three trust cards describing how every request is handled. */
export default function TrustCards() {
  return (
    <section aria-label="How every request is handled" className="border-y border-zinc-200 bg-surface py-10 sm:py-12">
      <ul className="container-site grid gap-4 md:grid-cols-3">
        {TRUST_CARDS.map((c) => {
          const Icon = ICONS[c.icon];
          return (
            <li key={c.title} className="panel flex gap-4 p-5">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-brand-50 text-brand-600 ring-1 ring-inset ring-brand-100">
                <Icon className="h-5 w-5" />
              </span>
              <div>
                <h3 className="font-display text-lg font-bold uppercase leading-tight text-zinc-900">{c.title}</h3>
                <p className="mt-1 text-sm text-zinc-600">{c.text}</p>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
