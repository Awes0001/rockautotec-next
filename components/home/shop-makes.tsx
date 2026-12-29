import Image from "next/image";
import Link from "next/link";
import { MAKES } from "@/lib/makes";
import { quoteHref } from "@/lib/quote";

/** Every make with its own page, set as type rather than logos. Other makes are on /parts#shop-by-make. */
export default function ShopMakes() {
  return (
    <section aria-labelledby="makes-title" className="bg-zinc-950 text-white">
      <div className="lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,8fr)]">
        <div className="relative aspect-[16/9] lg:aspect-auto">
          <Image
            src="/images/hero/hero-muscle-mustang.webp"
            alt="Dark blue classic muscle car on a winding road"
            fill
            loading="lazy"
            sizes="(min-width: 1024px) 39vw, 100vw"
            className="object-cover object-[66%_60%]"
          />
        </div>
        <div className="px-4 py-14 sm:px-6 sm:py-20 lg:max-w-[820px] lg:py-24 lg:pl-16 lg:pr-8 xl:pl-20">
          <h2 id="makes-title" className="home-title !text-white">Shop by make</h2>
          <ul className="mt-7 flex flex-wrap gap-x-5 gap-y-1 sm:gap-x-7 lg:mt-9">
            {MAKES.map((m) => (
              <li key={m.slug}>
                <Link
                  href={`/make/${m.slug}`}
                  className="inline-block py-1 font-display text-[26px] font-bold leading-tight text-zinc-300 decoration-2 underline-offset-[6px] transition-colors hover:text-white hover:underline sm:text-4xl"
                >
                  {m.name}
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-9 max-w-xl text-[15px] leading-relaxed text-zinc-300">
            Exotic, classic or discontinued make?{" "}
            <Link href="/parts#shop-by-make" className="font-semibold text-white underline underline-offset-4 hover:no-underline">See the other makes</Link>{" "}
            or{" "}
            <Link href={quoteHref({ name: "" })} className="font-semibold text-white underline underline-offset-4 hover:no-underline">tell us what you drive</Link>.
          </p>
          <p className="mt-4 max-w-xl text-xs leading-relaxed text-zinc-400">
            Make names are trademarks of their owners. Elite Enterprizes is not affiliated with or endorsed by any vehicle manufacturer.
          </p>
        </div>
      </div>
    </section>
  );
}
