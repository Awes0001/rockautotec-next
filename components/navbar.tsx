"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Search, Phone, Menu, X, ChevronDown, ChevronRight,
  Package, Building2, Car, Tag, Mail, Home, LayoutGrid, Info, Wrench, MessageSquare,
} from "lucide-react";
import { CATEGORIES, CATEGORY_SLUGS, CATEGORY_ICON_NAMES, BRANDS, brandSlug } from "@/lib/catalog-meta";
import type { NavSuggestion } from "@/lib/navbar-suggestions";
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

/** Plain links in the second header row (after the three menus). */
const ROW_LINKS = [
  { label: "Fleet & Commercial", href: "/fleet", icon: Building2, show: "hidden xl:flex" },
  { label: "Fitment Help", href: "/fitment", icon: Wrench, show: "" },
  { label: "Order Status", href: "/orders", icon: Package, show: "hidden xl:flex" },
  { label: "About Us", href: "/about", icon: Info, show: "hidden" },
  { label: "Contact", href: "/contact", icon: Mail, show: "" },
];

/**
 * Two-row header (Reference 1):
 *  Row 1 — logo, wide search with red search button, red two-line call block, My Garage.
 *  Row 2 — navigation with a red underline on the active item.
 * Phones: logo + call + menu, then a search row and a "Select your vehicle" bar.
 */
/** Make names and slugs for the menus, passed from the server layout so lib/makes.ts stays server-side. */
export interface NavMake {
  name: string;
  slug: string;
}

type SuggestFn = (query: string) => NavSuggestion[];

export default function Navbar({ makes }: { makes: NavMake[] }) {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState<MegaPanel>(null);
  const [megaPanel, setMegaPanel] = useState<MegaPanel>(null);
  const [searchQ, setSearchQ] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);
  const mobileSearchRef = useRef<HTMLDivElement>(null);
  const megaTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const headerRef = useRef<HTMLElement>(null);
  // Where the mobile drawer starts: just below the header's first row, wherever the header currently
  // sits (it is lower while the homepage review bar above it is still on screen).
  const [drawerTop, setDrawerTop] = useState<number | null>(null);

  // Search suggestions load on first use (lib/navbar-suggestions.ts), keeping the catalog out of
  // the initial bundle. Supplier-confirmed listings first, then brand-free part types.
  const [suggest, setSuggest] = useState<{ fn: SuggestFn } | null>(null);
  const loadSuggest = useCallback(() => {
    if (suggest) return;
    import("@/lib/navbar-suggestions").then((m) => setSuggest({ fn: m.navbarSuggestions })).catch(() => {});
  }, [suggest]);
  const suggestions: NavSuggestion[] = suggest ? suggest.fn(searchQ) : [];

  const openPanel = useCallback((p: MegaPanel) => {
    if (megaTimer.current) clearTimeout(megaTimer.current);
    setMegaPanel(p);
  }, []);
  const closePanel = useCallback(() => {
    megaTimer.current = setTimeout(() => setMegaPanel(null), 120);
  }, []);

  useEffect(() => {
    function handler(e: MouseEvent) {
      const t = e.target as Node;
      if (!searchRef.current?.contains(t) && !mobileSearchRef.current?.contains(t)) setSearchOpen(false);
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
    if (mobileOpen && headerRef.current) {
      const rowHeight = window.matchMedia("(min-width: 1024px)").matches ? 76 : 64;
      setDrawerTop(Math.max(0, headerRef.current.getBoundingClientRect().top) + rowHeight);
    }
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

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname === href || pathname?.startsWith(`${href}/`));
  const underline = (active: boolean) =>
    `relative flex h-12 items-center gap-1.5 px-3 text-[13px] font-bold uppercase tracking-wide transition-colors after:absolute after:inset-x-3 after:bottom-0 after:h-[3px] after:rounded-t after:bg-brand-600 after:transition-opacity ${
      active ? "text-brand-700 after:opacity-100" : "text-zinc-800 after:opacity-0 hover:text-brand-700"
    }`;

  const panelButton = (panel: Exclude<MegaPanel, null>, label: string, Icon: typeof Car, active: boolean) => (
    <button type="button" aria-expanded={megaPanel === panel} onClick={() => setMegaPanel(megaPanel === panel ? null : panel)} className={underline(active || megaPanel === panel)}>
      <Icon className="h-4 w-4" />
      {label}
      <ChevronDown className={`h-3.5 w-3.5 transition-transform ${megaPanel === panel ? "rotate-180" : ""}`} />
    </button>
  );

  const searchForm = (id: string) => (
    <form onSubmit={submitSearch} role="search" className="flex">
      <label htmlFor={id} className="sr-only">Search parts</label>
      <div className="relative flex-1">
        <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
        <input
          id={id}
          type="search"
          value={searchQ}
          autoComplete="off"
          onChange={(e) => {
            loadSuggest();
            setSearchQ(e.target.value);
            setSearchOpen(true);
          }}
          onFocus={() => {
            loadSuggest();
            setSearchOpen(true);
          }}
          onPointerEnter={loadSuggest}
          placeholder="Search by part name, part number, brand or category…"
          className="w-full rounded-l-md border border-r-0 border-zinc-300 bg-surface py-2.5 pl-10 pr-3 text-sm outline-none focus:border-brand-600 focus:bg-white"
        />
      </div>
      <button type="submit" aria-label="Search" className="flex items-center rounded-r-md bg-brand-600 px-4 text-white hover:bg-brand-700">
        <Search className="h-4 w-4" />
      </button>
    </form>
  );

  const suggestionList = searchOpen && searchQ.trim().length >= 2 && (
    <div className="absolute left-0 right-0 top-full z-50 mt-1 overflow-hidden rounded-md border border-zinc-200 bg-white shadow-xl">
      {suggestions.length > 0 ? (
        <>
          {suggestions.map((s) => (
            <Link
              key={s.key}
              href={s.href}
              onClick={() => {
                setSearchOpen(false);
                setSearchQ("");
              }}
              className="flex items-center gap-3 px-4 py-2.5 hover:bg-zinc-50"
            >
              <PartIcon category={s.category} iconName={CATEGORY_ICON_NAMES[s.category]} className="h-8 w-8 shrink-0 rounded" iconClassName="h-4 w-4" />
              <span className="min-w-0">
                <span className="block truncate text-sm font-medium text-zinc-900">{s.title}</span>
                <span className="block text-xs text-zinc-500">{s.subtitle}</span>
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
  );

  return (
    <header ref={headerRef} className="sticky top-0 z-50 bg-white shadow-[0_1px_0_rgba(15,23,42,0.08),0_6px_20px_rgba(15,23,42,0.05)]">
      {/* Row 1 */}
      <div className="container-site flex h-16 items-center gap-3 lg:h-[76px] lg:gap-6">
        <button
          type="button"
          onClick={() => setMobileOpen((o) => !o)}
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-zinc-300 text-zinc-900 xl:hidden"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
        <Logo />

        <div ref={searchRef} className="relative hidden flex-1 md:block lg:max-w-2xl">
          {searchForm("site-search")}
          {suggestionList}
        </div>

        <div className="ml-auto flex items-center gap-2 whitespace-nowrap">
          <div className="hidden lg:block">
            <GarageDropdown />
          </div>
          <a href={BUSINESS.phoneTel} aria-label={`Call ${BUSINESS.phoneDisplay}`} className="flex items-center gap-2.5 rounded-lg bg-brand-600 px-2.5 py-2 text-white shadow-sm hover:bg-brand-700 min-[360px]:px-3 sm:px-4">
            <Phone className="h-5 w-5" />
            <span className="hidden leading-tight sm:block">
              <span className="block text-[10px] font-bold uppercase tracking-[0.14em] text-white">Call now</span>
              <span className="block font-display text-lg font-bold tracking-wide">{BUSINESS.phoneDisplay}</span>
            </span>
            {/* Icon only on very narrow phones (320px) so the header never overflows the screen. */}
            <span className="hidden text-xs font-bold uppercase min-[360px]:inline sm:hidden">Call</span>
          </a>
        </div>
      </div>

      {/* Row 2 — desktop navigation */}
      <div className="hidden border-t border-zinc-200 lg:block">
        <nav aria-label="Main" className="container-site relative flex items-center whitespace-nowrap">
          <Link href="/" aria-current={isActive("/") ? "page" : undefined} className={underline(isActive("/"))}>
            <Home className="h-4 w-4" /> Home
          </Link>
          <div onMouseEnter={() => openPanel("category")} onMouseLeave={closePanel}>{panelButton("category", "Categories", LayoutGrid, Boolean(pathname?.startsWith("/category") || pathname === "/parts"))}</div>
          <div onMouseEnter={() => openPanel("make")} onMouseLeave={closePanel}>{panelButton("make", "Shop by Make", Car, Boolean(pathname?.startsWith("/make")))}</div>
          <div onMouseEnter={() => openPanel("brand")} onMouseLeave={closePanel}>{panelButton("brand", "Shop by Brand", Tag, Boolean(pathname?.startsWith("/brand")))}</div>
          {/* Lower-priority links appear as width allows; all are also in the footer and the menu drawer. */}
          {ROW_LINKS.map(({ label, href, icon: Icon, show }) => (
            <Link key={href} href={href} aria-current={isActive(href) ? "page" : undefined} className={`${underline(Boolean(isActive(href)))} ${show}`}>
              <Icon className="h-4 w-4" /> {label}
            </Link>
          ))}

          {megaPanel && (
            <div
              onMouseEnter={() => openPanel(megaPanel)}
              onMouseLeave={closePanel}
              className="absolute left-4 right-4 top-full z-50 whitespace-normal rounded-b-lg border border-t-0 border-zinc-200 bg-white p-6 shadow-2xl sm:left-6 sm:right-6 lg:left-8 lg:right-8"
            >
              {megaPanel === "make" && (
                <>
                  <p className="eyebrow mb-4">Shop parts by vehicle make</p>
                  <div className="grid grid-cols-6 gap-1">
                    {makes.map((m) => (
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
        </nav>
      </div>

      {/* Phones: search row + "Select your vehicle" bar */}
      <div className="border-t border-zinc-200 md:hidden">
        <div className="container-site py-2">
          <div ref={mobileSearchRef} className="relative">
            {searchForm("mobile-search")}
            {suggestionList}
          </div>
        </div>
        {/* The homepage opens with the finder itself, so the shortcut is only needed elsewhere. */}
        {pathname !== "/" && (
          <Link href="/#find-parts" className="flex items-center justify-between border-t border-zinc-200 bg-surface px-4 py-2 text-xs font-bold uppercase tracking-wide text-zinc-800">
            <span className="flex items-center gap-2"><Car className="h-4 w-4 text-brand-600" /> Select your vehicle <span className="font-semibold normal-case tracking-normal text-zinc-700">(Year · Make · Model)</span></span>
            <ChevronRight className="h-4 w-4" />
          </Link>
        )}
      </div>

      {/* Mobile / tablet drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-x-0 bottom-0 top-16 z-40 overflow-y-auto bg-white lg:top-[76px] xl:hidden"
          style={drawerTop !== null ? { top: drawerTop } : undefined}
        >
          <div className="container-site space-y-1 py-4">
            <div className="mb-3"><GarageDropdown /></div>
            <Link href="/" onClick={() => setMobileOpen(false)} className="flex items-center gap-3 border-b border-zinc-100 py-3 text-sm font-semibold text-zinc-800">
              <Home className="h-4 w-4 text-brand-600" /> Home
            </Link>
            {([
              ["category", "Categories"],
              ["make", "Shop by Make"],
              ["brand", "Shop by Brand"],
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
                      makes.map((m) => (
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

            {ROW_LINKS.map(({ label, href, icon: Icon }) => (
              <Link key={href} href={href} onClick={() => setMobileOpen(false)} className="flex items-center gap-3 border-b border-zinc-100 py-3 text-sm font-semibold text-zinc-800">
                <Icon className="h-4 w-4 text-brand-600" /> {label}
              </Link>
            ))}

            <div className="grid grid-cols-2 gap-2 pt-4">
              <a href={BUSINESS.phoneTel} className="btn-red">
                <Phone className="h-4 w-4" /> Call Now
              </a>
              <Link href={quoteHref({ name: "" })} onClick={() => setMobileOpen(false)} className="btn-navy">
                Request Quote
              </Link>
              <a href={BUSINESS.smsHref} className="btn-light col-span-2">
                <MessageSquare className="h-4 w-4" /> Text {BUSINESS.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
