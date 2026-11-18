"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Search, Phone, Menu, X, ChevronDown, ChevronRight,
  Package, Building2, Car, Tag, FileText, Mail,
} from "lucide-react";
import { CATEGORIES, CATEGORY_SLUGS, CATEGORY_ICON_NAMES, BRANDS, brandSlug } from "@/lib/catalog";
import { MAKES } from "@/lib/makes";
import { searchProducts } from "@/lib/search";
import { BUSINESS } from "@/lib/business";
import { quoteHref } from "@/lib/quote";
import PartIcon from "@/components/part-icon";
import Logo from "@/components/logo";
import { GarageDropdown } from "@/components/my-garage";

type MegaPanel = "make" | "category" | "brand" | null;

const NAV_CATEGORIES = CATEGORIES.map((label) => ({
  label,
  slug: CATEGORY_SLUGS[label],
  iconName: CATEGORY_ICON_NAMES[label],
}));

const QUICK_LINKS = [
  { label: "Fleet & Commercial", href: "/fleet", icon: Building2 },
  { label: "Order Status", href: "/orders", icon: Package },
  { label: "Fitment Help", href: "/fitment", icon: Car },
  { label: "Contact", href: "/contact", icon: Mail },
];

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState<MegaPanel>(null);
  const [megaPanel, setMegaPanel] = useState<MegaPanel>(null);
  const [searchQ, setSearchQ] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);
  const megaTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const suggestions = searchQ.trim().length >= 2 ? searchProducts(searchQ).slice(0, 6).map((r) => r.product) : [];

  const openPanel = useCallback((p: MegaPanel) => {
    if (megaTimer.current) clearTimeout(megaTimer.current);
    setMegaPanel(p);
  }, []);
  const closePanel = useCallback(() => {
    megaTimer.current = setTimeout(() => setMegaPanel(null), 120);
  }, []);

  useEffect(() => {
    function handler(e: MouseEvent) {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) setSearchOpen(false);
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setMegaPanel(null);
        setSearchOpen(false);
        setMobileOpen(false);
      }
    }
    document.addEventListener("mousedown", handler);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", handler);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  // The staff dashboard has its own chrome.
  if (pathname?.startsWith("/admin")) return null;

  function submitSearch(e: React.FormEvent) {
    e.preventDefault();
    const q = searchQ.trim();
    if (!q) return;
    router.push(`/search?q=${encodeURIComponent(q)}`);
    setSearchOpen(false);
    setMobileOpen(false);
    setSearchQ("");
  }

  const panelButton = (panel: Exclude<MegaPanel, null>, label: string, Icon: typeof Car) => (
    <button
      type="button"
      aria-expanded={megaPanel === panel}
      onClick={() => setMegaPanel(megaPanel === panel ? null : panel)}
      className={`flex h-11 items-center gap-1.5 px-4 text-[13px] font-bold uppercase tracking-wide transition-colors ${
        megaPanel === panel ? "bg-brand-600 text-white" : "text-white hover:bg-white/10"
      }`}
    >
      <Icon className="h-4 w-4" />
      {label}
      <ChevronDown className={`h-3.5 w-3.5 transition-transform ${megaPanel === panel ? "rotate-180" : ""}`} />
    </button>
  );

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      {/* Utility bar */}
      <div className="bg-ink text-zinc-300">
        <div className="container-site flex h-8 items-center justify-between text-xs">
          <p className="truncate">
            <span className="hidden sm:inline">OEM &amp; aftermarket parts sourcing · </span>
            Every part VIN-checked and quoted individually
          </p>
          <div className="hidden items-center gap-5 sm:flex">
            <Link href="/orders" className="hover:text-white">Order Status</Link>
            <Link href="/fleet" className="hover:text-white">Fleet Accounts</Link>
            <a href={BUSINESS.phoneTel} className="flex items-center gap-1.5 font-semibold text-white">
              <Phone className="h-3 w-3 text-brand-500" /> {BUSINESS.phoneDisplay}
            </a>
          </div>
        </div>
      </div>

      {/* Main bar */}
      <div className="border-b border-zinc-200">
        <div className="container-site flex h-16 items-center gap-4 lg:h-[72px]">
          <Logo />

          <div ref={searchRef} className="relative hidden flex-1 md:block md:max-w-xl lg:mx-4">
            <form onSubmit={submitSearch} role="search" className="flex">
              <label htmlFor="site-search" className="sr-only">Search parts</label>
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
                <input
                  id="site-search"
                  type="search"
                  value={searchQ}
                  autoComplete="off"
                  onChange={(e) => {
                    setSearchQ(e.target.value);
                    setSearchOpen(true);
                  }}
                  onFocus={() => setSearchOpen(true)}
                  placeholder="Search part, brand or category…"
                  className="w-full rounded-l-md border border-r-0 border-zinc-300 bg-zinc-50 py-2.5 pl-10 pr-3 text-sm outline-none focus:border-brand-600 focus:bg-white"
                />
              </div>
              <button type="submit" className="rounded-r-md bg-ink px-5 text-xs font-bold uppercase tracking-wide text-white hover:bg-zinc-800">
                Search
              </button>
            </form>

            {searchOpen && searchQ.trim().length >= 2 && (
              <div className="absolute left-0 right-0 top-full z-50 mt-1 overflow-hidden rounded-md border border-zinc-200 bg-white shadow-xl">
                {suggestions.length > 0 ? (
                  <>
                    {suggestions.map((part) => (
                      <Link
                        key={part.id}
                        href={`/part/${part.id}`}
                        onClick={() => {
                          setSearchOpen(false);
                          setSearchQ("");
                        }}
                        className="flex items-center gap-3 px-4 py-2.5 hover:bg-zinc-50"
                      >
                        <PartIcon category={part.category} iconName={CATEGORY_ICON_NAMES[part.category]} className="h-8 w-8 shrink-0 rounded" iconClassName="h-4 w-4" />
                        <span className="min-w-0">
                          <span className="block truncate text-sm font-medium text-zinc-900">{part.name}</span>
                          <span className="block text-xs text-zinc-500">{part.brand} · {part.partType}</span>
                        </span>
                      </Link>
                    ))}
                    <Link
                      href={`/search?q=${encodeURIComponent(searchQ)}`}
                      onClick={() => setSearchOpen(false)}
                      className="flex items-center justify-center gap-1 border-t border-zinc-100 bg-zinc-50 px-4 py-2.5 text-xs font-bold text-brand-700"
                    >
                      See all results <ChevronRight className="h-3 w-3" />
                    </Link>
                  </>
                ) : (
                  <div className="px-4 py-3 text-sm text-zinc-600">
                    No catalog match.{" "}
                    <Link href={quoteHref({ name: searchQ })} className="font-semibold text-brand-700 underline" onClick={() => setSearchOpen(false)}>
                      Request a quote for &ldquo;{searchQ}&rdquo;
                    </Link>
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="ml-auto flex items-center gap-2">
            <GarageDropdown />
            <Link href={quoteHref({ name: "" })} className="btn-dark hidden !px-4 !py-2.5 !text-xs lg:inline-flex">
              <FileText className="h-4 w-4" /> Request Quote
            </Link>
            <a href={BUSINESS.phoneTel} className="btn-red !px-3 !py-2.5 !text-xs sm:!px-4">
              <Phone className="h-4 w-4" />
              <span className="hidden sm:inline">Call {BUSINESS.phoneDisplay}</span>
              <span className="sm:hidden">Call</span>
            </a>
            <button
              type="button"
              onClick={() => setMobileOpen((o) => !o)}
              className="flex h-10 w-10 items-center justify-center rounded-md border border-zinc-300 text-zinc-900 lg:hidden"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Desktop nav row */}
      <nav aria-label="Main" className="hidden bg-ink lg:block">
        <div className="container-site relative flex items-center">
          <div onMouseEnter={() => openPanel("make")} onMouseLeave={closePanel}>{panelButton("make", "Shop by Make", Car)}</div>
          <div onMouseEnter={() => openPanel("category")} onMouseLeave={closePanel}>{panelButton("category", "Parts Categories", Package)}</div>
          <div onMouseEnter={() => openPanel("brand")} onMouseLeave={closePanel}>{panelButton("brand", "Brands", Tag)}</div>
          {QUICK_LINKS.map(({ label, href }) => (
            <Link
              key={href}
              href={href}
              className={`flex h-11 items-center px-4 text-[13px] font-bold uppercase tracking-wide transition-colors ${
                pathname === href ? "text-brand-500" : "text-zinc-300 hover:text-white"
              }`}
            >
              {label}
            </Link>
          ))}

          {megaPanel && (
            <div
              onMouseEnter={() => openPanel(megaPanel)}
              onMouseLeave={closePanel}
              className="absolute left-4 right-4 top-full z-50 rounded-b-lg border border-t-0 border-zinc-200 bg-white p-6 shadow-2xl sm:left-6 sm:right-6 lg:left-8 lg:right-8"
            >
              {megaPanel === "make" && (
                <>
                  <p className="eyebrow mb-4">Shop parts by vehicle make</p>
                  <div className="grid grid-cols-6 gap-1">
                    {MAKES.map((m) => (
                      <Link key={m.slug} href={`/make/${m.slug}`} onClick={() => setMegaPanel(null)} className="rounded px-3 py-2 text-sm text-zinc-700 hover:bg-zinc-100 hover:text-brand-700">
                        {m.name}
                      </Link>
                    ))}
                  </div>
                </>
              )}
              {megaPanel === "category" && (
                <>
                  <p className="eyebrow mb-4">Parts categories</p>
                  <div className="grid grid-cols-4 gap-1">
                    {NAV_CATEGORIES.map((c) => (
                      <Link key={c.slug} href={`/category/${c.slug}`} onClick={() => setMegaPanel(null)} className="flex items-center gap-3 rounded px-3 py-2 text-sm text-zinc-700 hover:bg-zinc-100 hover:text-brand-700">
                        <PartIcon category={c.label} iconName={c.iconName} className="h-8 w-8 shrink-0 rounded" iconClassName="h-4 w-4" />
                        {c.label}
                      </Link>
                    ))}
                  </div>
                </>
              )}
              {megaPanel === "brand" && (
                <>
                  <p className="eyebrow mb-4">Brands we source</p>
                  <div className="grid grid-cols-5 gap-1">
                    {BRANDS.map((b) => (
                      <Link key={b} href={`/brand/${brandSlug(b)}`} onClick={() => setMegaPanel(null)} className="rounded px-3 py-2 text-sm text-zinc-700 hover:bg-zinc-100 hover:text-brand-700">
                        {b}
                      </Link>
                    ))}
                  </div>
                </>
              )}
            </div>
          )}
        </div>
      </nav>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="fixed inset-x-0 bottom-0 top-24 z-40 overflow-y-auto bg-white lg:hidden">
          <div className="container-site space-y-1 py-4">
            <form onSubmit={submitSearch} role="search" className="mb-4 flex">
              <label htmlFor="mobile-search" className="sr-only">Search parts</label>
              <input
                id="mobile-search"
                type="search"
                value={searchQ}
                onChange={(e) => setSearchQ(e.target.value)}
                placeholder="Search part, brand or category…"
                className="field rounded-r-none"
              />
              <button type="submit" className="rounded-r-md bg-ink px-4 text-white" aria-label="Search">
                <Search className="h-4 w-4" />
              </button>
            </form>

            {([
              ["make", "Shop by Make"],
              ["category", "Parts Categories"],
              ["brand", "Brands"],
            ] as const).map(([key, label]) => (
              <div key={key} className="border-b border-zinc-100">
                <button
                  type="button"
                  onClick={() => setMobileSection(mobileSection === key ? null : key)}
                  aria-expanded={mobileSection === key}
                  className="flex w-full items-center justify-between py-3 text-sm font-bold uppercase tracking-wide text-zinc-900"
                >
                  {label}
                  <ChevronDown className={`h-4 w-4 transition-transform ${mobileSection === key ? "rotate-180" : ""}`} />
                </button>
                {mobileSection === key && (
                  <div className="grid grid-cols-2 gap-1 pb-3">
                    {key === "make" &&
                      MAKES.map((m) => (
                        <Link key={m.slug} href={`/make/${m.slug}`} onClick={() => setMobileOpen(false)} className="rounded px-2 py-2 text-sm text-zinc-700 hover:bg-zinc-100">
                          {m.name}
                        </Link>
                      ))}
                    {key === "category" &&
                      NAV_CATEGORIES.map((c) => (
                        <Link key={c.slug} href={`/category/${c.slug}`} onClick={() => setMobileOpen(false)} className="rounded px-2 py-2 text-sm text-zinc-700 hover:bg-zinc-100">
                          {c.label}
                        </Link>
                      ))}
                    {key === "brand" &&
                      BRANDS.map((b) => (
                        <Link key={b} href={`/brand/${brandSlug(b)}`} onClick={() => setMobileOpen(false)} className="rounded px-2 py-2 text-sm text-zinc-700 hover:bg-zinc-100">
                          {b}
                        </Link>
                      ))}
                  </div>
                )}
              </div>
            ))}

            {QUICK_LINKS.map(({ label, href, icon: Icon }) => (
              <Link key={href} href={href} onClick={() => setMobileOpen(false)} className="flex items-center gap-3 border-b border-zinc-100 py-3 text-sm font-semibold text-zinc-800">
                <Icon className="h-4 w-4 text-brand-600" /> {label}
              </Link>
            ))}

            <div className="grid grid-cols-2 gap-2 pt-4">
              <a href={BUSINESS.phoneTel} className="btn-red">
                <Phone className="h-4 w-4" /> Call Now
              </a>
              <Link href={quoteHref({ name: "" })} onClick={() => setMobileOpen(false)} className="btn-dark">
                Request Quote
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
