"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { AlertTriangle, ArrowRight, Car, Hash, Loader2, ScanLine } from "lucide-react";
import VehicleSearch, { type VehicleSelection } from "@/components/vehicle-search";
import { getAllMakes } from "@/data/vehicles";
import { quoteHref } from "@/lib/quote";

type Tab = "vehicle" | "vin" | "part";

const TABS: { id: Tab; label: string; icon: typeof Car }[] = [
  { id: "vehicle", label: "Year / Make / Model", icon: Car },
  { id: "vin", label: "Use my VIN", icon: ScanLine },
  { id: "part", label: "Part # or Name", icon: Hash },
];

/**
 * Homepage finder: vehicle selector, NHTSA VIN decoder, or a free-text part / part-number search.
 * "card" is the boxed widget; "strip" is the light, full-width row used under the homepage hero.
 */
export default function VehicleLookup({ variant = "card" }: { variant?: "card" | "strip" }) {
  const strip = variant === "strip";
  const router = useRouter();
  const [tab, setTab] = useState<Tab>("vehicle");
  const [vin, setVin] = useState("");
  const [vinLoading, setVinLoading] = useState(false);
  const [vinError, setVinError] = useState("");
  const [partQuery, setPartQuery] = useState("");

  function handleVehicleSearch({ year, make, model, engine }: VehicleSelection) {
    const qs = new URLSearchParams({ year, make, model, ...(engine ? { engine } : {}) });
    router.push(`/search?${qs.toString()}`);
  }

  /** Decodes the VIN and opens the matching parts page; the results page shows which vehicle was found. */
  async function searchByVin(e: FormEvent) {
    e.preventDefault();
    if (vinLoading) return;
    const cleaned = vin.trim().toUpperCase();
    setVinError("");
    if (!/^[A-HJ-NPR-Z0-9]{17}$/.test(cleaned)) {
      setVinError("A VIN is exactly 17 letters and numbers (I, O and Q are never used).");
      return;
    }
    setVinLoading(true);
    try {
      const res = await fetch(`https://vpic.nhtsa.dot.gov/api/vehicles/decodevinvalues/${cleaned}?format=json`);
      const r = (await res.json())?.Results?.[0];
      if (!r?.Make || !r?.ModelYear || !r?.Model) {
        setVinError("We couldn't read that VIN. Double-check it, or include it in a quote request and we'll verify it.");
        return;
      }
      // NHTSA returns makes in capitals ("HONDA"); use our spelling when we know the make.
      const make = getAllMakes().find((m) => m.toLowerCase() === String(r.Make).toLowerCase()) ?? r.Make;
      router.push(`/search?${new URLSearchParams({ year: r.ModelYear, make, model: r.Model, vin: cleaned }).toString()}`);
    } catch {
      setVinError("The NHTSA VIN service is unavailable right now. Use Year / Make / Model, or call us.");
    } finally {
      setVinLoading(false);
    }
  }

  return (
    <div className={strip ? "" : "card overflow-hidden shadow-xl"}>
      <div
        role="tablist"
        aria-label="Find parts by"
        className={strip ? "flex flex-wrap gap-1.5" : "grid grid-cols-3 bg-ink"}
      >
        {TABS.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            role="tab"
            type="button"
            aria-selected={tab === id}
            onClick={() => setTab(id)}
            className={
              strip
                ? `flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11px] font-bold uppercase tracking-wide ${
                    tab === id
                      ? "border-navy-900 bg-navy-900 text-white"
                      : "border-zinc-300 bg-white text-zinc-700 hover:border-zinc-500"
                  }`
                : `flex items-center justify-center gap-1.5 px-2 py-3 text-[11px] font-bold uppercase tracking-wide sm:text-xs ${
                    tab === id ? "bg-brand-600 text-white" : "text-zinc-300 hover:bg-white/10 hover:text-white"
                  }`
            }
          >
            <Icon className="hidden h-4 w-4 sm:block" /> {label}
          </button>
        ))}
      </div>

      <div className={strip ? "pt-3" : "p-5 sm:p-6"} role="tabpanel">
        {tab === "vehicle" && <VehicleSearch onSearch={handleVehicleSearch} variant={strip ? "strip" : "hero"} />}

        {tab === "vin" && (
          <form onSubmit={searchByVin} noValidate>
            <label htmlFor="vin-input" className="field-label">17-character VIN</label>
            <div className="flex flex-col gap-3 sm:flex-row">
              <input
                id="vin-input"
                value={vin}
                onChange={(e) => setVin(e.target.value.toUpperCase().slice(0, 17))}
                placeholder="e.g. 1HGCM82633A004352"
                maxLength={17}
                className="field font-mono tracking-wider"
              />
              <button type="submit" disabled={vinLoading} className="btn-red whitespace-nowrap">
                {vinLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <ArrowRight className="h-4 w-4" />}
                {vinLoading ? "Checking…" : "Find parts"}
              </button>
            </div>
            <p className="mt-2 text-xs text-zinc-500">{vin.length}/17 · decoded with the free NHTSA vPIC database</p>
            {vinError && (
              <p role="alert" className="mt-3 flex items-start gap-2 rounded-md border border-rose-200 bg-rose-50 px-3 py-2.5 text-sm text-rose-800">
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" /> {vinError}
              </p>
            )}
          </form>
        )}

        {tab === "part" && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (partQuery.trim()) router.push(`/search?q=${encodeURIComponent(partQuery.trim())}`);
            }}
          >
            <label htmlFor="part-query" className="field-label">Part name, OEM or aftermarket part number</label>
            <div className="flex flex-col gap-3 sm:flex-row">
              <input
                id="part-query"
                value={partQuery}
                onChange={(e) => setPartQuery(e.target.value)}
                placeholder="e.g. front brake pads, 04465-AZ010"
                className="field"
              />
              <button type="submit" disabled={!partQuery.trim()} className="btn-red whitespace-nowrap">
                Search
              </button>
            </div>
            <p className="mt-2 text-xs text-zinc-500">
              Have an exact part number?{" "}
              <a href={quoteHref({ name: partQuery || "" })} className="font-semibold text-brand-700 underline">
                Send it with a quote request
              </a>{" "}
              and a specialist will cross-reference it for your vehicle.
            </p>
          </form>
        )}
      </div>
    </div>
  );
}
