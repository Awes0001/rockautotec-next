"use client";

import { useId, useRef, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, ChevronDown, Loader2 } from "lucide-react";
import { ALL_YEARS, getAllMakes, getMakesForYear, getModelsForMakeYear } from "@/data/vehicles";

type Mode = "vehicle" | "vin";

const SELECT =
  "h-13 w-full cursor-pointer appearance-none rounded-md border border-white bg-white pl-4 pr-10 text-base font-semibold text-zinc-950 outline-none transition-colors hover:border-zinc-300 focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950";

/**
 * Homepage vehicle finder. Three native selects and a button, so a customer can pick a vehicle in a few
 * seconds and phones show their own picker. Trim and engine are not asked for here: a specialist confirms
 * them from the VIN before quoting. It is a real GET form to /search, the same results page as before.
 */
export default function VehicleFinder() {
  const router = useRouter();
  const uid = useId();
  const [mode, setMode] = useState<Mode>("vehicle");
  const [year, setYear] = useState("");
  const [make, setMake] = useState("");
  const [model, setModel] = useState("");
  const [vin, setVin] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const yearRef = useRef<HTMLSelectElement>(null);
  const makeRef = useRef<HTMLSelectElement>(null);
  const modelRef = useRef<HTMLSelectElement>(null);
  const vinRef = useRef<HTMLInputElement>(null);

  const makes = year ? getMakesForYear(Number(year)) : [];
  const models = year && make ? getModelsForMakeYear(make, Number(year)) : [];

  function switchMode(next: Mode) {
    setMode(next);
    setError("");
  }

  function submitVehicle(e: FormEvent) {
    e.preventDefault();
    const missing = !year ? ["year", yearRef] as const : !make ? ["make", makeRef] as const : !model ? ["model", modelRef] as const : null;
    if (missing) {
      setError(`Choose your ${missing[0]} first.`);
      missing[1].current?.focus();
      return;
    }
    setError("");
    router.push(`/search?${new URLSearchParams({ year, make, model })}`);
  }

  async function submitVin(e: FormEvent) {
    e.preventDefault();
    if (loading) return;
    const clean = vin.trim().toUpperCase();
    if (!/^[A-HJ-NPR-Z0-9]{17}$/.test(clean)) {
      setError("A VIN has exactly 17 letters and numbers, and never I, O or Q.");
      vinRef.current?.focus();
      return;
    }
    setError("");
    setLoading(true);
    try {
      const res = await fetch(`https://vpic.nhtsa.dot.gov/api/vehicles/decodevinvalues/${clean}?format=json`);
      const r = (await res.json())?.Results?.[0];
      if (!r?.Make || !r?.ModelYear || !r?.Model) {
        setError("We couldn't read that VIN. Check it, or call and we'll look it up with you.");
        return;
      }
      // NHTSA returns makes in capitals ("HONDA"); use our spelling when we know the make.
      const known = getAllMakes().find((m) => m.toLowerCase() === String(r.Make).toLowerCase());
      router.push(`/search?${new URLSearchParams({ year: r.ModelYear, make: known ?? r.Make, model: r.Model, vin: clean })}`);
    } catch {
      setError("The VIN lookup isn't responding. Use year, make and model, or call us.");
    } finally {
      setLoading(false);
    }
  }

  const tab = (id: Mode, label: string) => (
    <button
      type="button"
      aria-pressed={mode === id}
      onClick={() => switchMode(id)}
      className={`-my-2 py-2 text-sm font-semibold underline-offset-8 transition-colors ${
        mode === id ? "text-white underline decoration-2" : "text-zinc-400 hover:text-white"
      }`}
    >
      {label}
    </button>
  );

  const select = (
    label: string,
    name: string,
    value: string,
    options: (string | number)[],
    onChange: (v: string) => void,
    ref: React.Ref<HTMLSelectElement>,
    disabled = false,
    className = "",
  ) => (
    <div className={`relative ${className}`}>
      <label htmlFor={`${uid}-${name}`} className="sr-only">{label}</label>
      <select
        ref={ref}
        id={`${uid}-${name}`}
        name={name}
        value={value}
        disabled={disabled}
        onChange={(e) => {
          setError("");
          onChange(e.target.value);
        }}
        className={`${SELECT} disabled:cursor-not-allowed disabled:border-zinc-700 disabled:bg-zinc-800 disabled:text-zinc-400 disabled:opacity-100`}
      >
        <option value="">{label}</option>
        {options.map((o) => <option key={o} value={o}>{o}</option>)}
      </select>
      <ChevronDown aria-hidden="true" className={`pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 ${disabled ? "text-zinc-500" : "text-zinc-950"}`} />
    </div>
  );

  return (
    <div>
      <div className="flex gap-6" role="group" aria-label="Find parts by">
        {tab("vehicle", "Year, make, model")}
        {tab("vin", "Use my VIN")}
      </div>

      {mode === "vehicle" ? (
        <form action="/search" method="get" onSubmit={submitVehicle} className="mt-4 grid grid-cols-2 gap-2.5 lg:grid-cols-[0.8fr_1.1fr_1.3fr_auto]">
          {select("Year", "year", year, ALL_YEARS, (v) => { setYear(v); setMake(""); setModel(""); }, yearRef)}
          {select("Make", "make", make, makes, (v) => { setMake(v); setModel(""); }, makeRef, !year)}
          {select("Model", "model", model, models, setModel, modelRef, !make, "col-span-2 lg:col-span-1")}
          <button type="submit" className="btn-red group col-span-2 h-13 !px-7 !text-base lg:col-span-1">
            Find parts <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </button>
        </form>
      ) : (
        <form onSubmit={submitVin} className="mt-4 grid gap-2.5 lg:grid-cols-[1fr_auto]">
          <label htmlFor={`${uid}-vin`} className="sr-only">17-character VIN</label>
          <input
            ref={vinRef}
            id={`${uid}-vin`}
            value={vin}
            maxLength={17}
            autoComplete="off"
            autoCapitalize="characters"
            spellCheck={false}
            placeholder="17-character VIN"
            onChange={(e) => {
              setError("");
              setVin(e.target.value.toUpperCase());
            }}
            className="h-13 w-full rounded-md border border-white bg-white px-4 text-base font-semibold tracking-wider text-zinc-950 outline-none placeholder:font-normal placeholder:tracking-normal placeholder:text-zinc-500 focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950"
          />
          <button type="submit" className="btn-red group h-13 !px-7 !text-base">
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
            {loading ? "Checking VIN" : "Find parts"}
            {!loading && <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />}
          </button>
        </form>
      )}
      <p aria-live="polite" className={error ? "mt-3 text-sm font-semibold text-white" : "sr-only"}>{error}</p>
    </div>
  );
}
