import Image from "next/image";
import Link from "next/link";

/** Same process as /how-it-works and the Terms, in three steps. Change it there too if it changes here. */
const STEPS = [
  {
    title: "We check your VIN",
    text: "Send your VIN, or the year, make and model. A specialist checks the part against your vehicle and asks our suppliers about price and availability.",
  },
  {
    title: "You get an itemized quote",
    text: "The part, brand, shipping and any tax, line by line, in a private link. Asking is free and you don't have to accept.",
  },
  {
    title: "You approve, then pay",
    text: "Accept online and our team contacts you to arrange payment. We never ask for card numbers by web form, email or text. Your part ships with tracking once payment is verified.",
  },
];

export default function OrderSteps() {
  return (
    <section aria-labelledby="steps-title" className="container-site py-16 sm:py-24 lg:py-32">
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-x-8">
        <div className="lg:col-span-4">
          <h2 id="steps-title" className="home-title">How an order works</h2>
          <Link href="/how-it-works" className="mt-3 inline-block text-[15px] font-semibold text-zinc-950 underline underline-offset-4 hover:no-underline">
            See every step
          </Link>
          <div className="relative mt-10 hidden aspect-[4/5] overflow-hidden rounded-lg bg-zinc-200 lg:block">
            <Image src="/images/parts/brake-rotor.webp" alt="Technician holding a brake rotor" fill loading="lazy" sizes="32vw" className="object-cover object-[45%_50%] grayscale" />
          </div>
        </div>
        <ol className="lg:col-span-7 lg:col-start-6">
          {STEPS.map((s, i) => (
            <li key={s.title} className="grid grid-cols-[52px_1fr] border-t border-zinc-950 py-7 first:border-t-0 first:pt-0 sm:grid-cols-[112px_1fr] lg:py-12">
              <span aria-hidden="true" className="font-display text-5xl font-extrabold leading-[0.8] text-zinc-950 sm:text-8xl">{i + 1}</span>
              <div>
                <h3 className="font-display text-2xl font-bold leading-none text-zinc-950 sm:text-[32px]">{s.title}</h3>
                <p className="mt-3 max-w-lg leading-relaxed text-zinc-600">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
