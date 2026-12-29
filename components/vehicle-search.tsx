"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import {
  ALL_YEARS, getMakesForYear, getModelsForMakeYear, getTrimsForVehicle,
  getEngineSizesForTrim, getDriveTypesForEngine, getBodyStylesForEngine,
} from "@/data/vehicles";
import SearchableSelect from "@/components/searchable-select";

export interface VehicleSelection {
  year: string;
  make: string;
  model: string;
  trim: string;
  engine: string;
  /** Empty string when this vehicle doesn't have more than one drive-type option. */
  driveType: string;
  /** Empty string when this vehicle doesn't have more than one body-style option. */
  bodyStyle: string;
}

interface VehicleSearchProps {
  /** Called with the selection when the button is clicked. "strip" needs Year/Make/Model; the others also Trim/Engine. */
  onSearch?: (selection: VehicleSelection) => void;
  /** Visual variant — "hero" is the larger one-row desktop layout, "compact" is a tighter inline row,
   *  "strip" is the homepage finder: Year / Make / Model and the button on one row. It does not ask for trim or
   *  engine, because that list is generated rather than verified; a specialist confirms them from the VIN. */
  variant?: "hero" | "compact" | "strip";
  className?: string;
}

export default function VehicleSearch({ onSearch, variant = "hero", className = "" }: VehicleSearchProps) {
  const [year, setYear] = useState("");
  const [make, setMake] = useState("");
  const [model, setModel] = useState("");
  const [trim, setTrim] = useState("");
  const [engine, setEngine] = useState("");
  const [driveType, setDriveType] = useState("");
  const [bodyStyle, setBodyStyle] = useState("");
  const [hint, setHint] = useState("");
  const strip = variant === "strip";

  const yearNum = year ? parseInt(year, 10) : NaN;

  const makeOptions = useMemo(
    () => (year ? getMakesForYear(yearNum) : []),
    [year, yearNum]
  );
  const modelOptions = useMemo(
    () => (make && year ? getModelsForMakeYear(make, yearNum) : []),
    [make, year, yearNum]
  );
  const trimOptions = useMemo(
    () => (model && year ? getTrimsForVehicle(make, model, yearNum) : []),
    [make, model, year, yearNum]
  );
  const engineOptions = useMemo(
    () => (trim ? getEngineSizesForTrim(make, model, trim) : []),
    [make, model, trim]
  );
  const driveOptions = useMemo(
    () => (engine ? getDriveTypesForEngine(make, model, trim, engine) : []),
    [make, model, trim, engine]
  );
  const bodyOptions = useMemo(
    () => (engine ? getBodyStylesForEngine(make, model, trim, engine, driveOptions.length > 1 ? driveType : driveOptions[0] ?? "") : []),
    [make, model, trim, engine, driveType, driveOptions]
  );

  // Dependent resets — changing an upstream field clears everything below it
  // so no invalid combination can be submitted. Done in the change handlers
  // rather than effects to avoid an extra render per step.
  function pickYear(v: string) { setYear(v); setMake(""); setModel(""); setTrim(""); setEngine(""); setDriveType(""); setBodyStyle(""); }
  function pickMake(v: string) { setMake(v); setModel(""); setTrim(""); setEngine(""); setDriveType(""); setBodyStyle(""); }
  function pickModel(v: string) { setModel(v); setTrim(""); setEngine(""); setDriveType(""); setBodyStyle(""); }
  function pickTrim(v: string) { setTrim(v); setEngine(""); setDriveType(""); setBodyStyle(""); }
  function pickEngine(v: string) { setEngine(v); setDriveType(""); setBodyStyle(""); }
  function pickDriveType(v: string) { setDriveType(v); setBodyStyle(""); }

  // Drive Type / Body Style are only shown "if available" (more than one
  // option) — with a single option it is used automatically.
  const showDriveType = driveOptions.length > 1;
  const showBodyStyle = bodyOptions.length > 1;
  const effectiveDrive = showDriveType ? driveType : driveOptions[0] ?? "";
  const effectiveBody = showBodyStyle ? bodyStyle : bodyOptions[0] ?? "";

  const canSearch = strip ? Boolean(year && make && model) : Boolean(year && make && model && trim && engine);

  function handleSubmit() {
    if (strip && !canSearch) {
      setHint(`Choose your ${!year ? "year" : !make ? "make" : "model"} first.`);
      return;
    }
    setHint("");
    if (canSearch) {
      onSearch?.({ year, make, model, trim, engine, driveType: effectiveDrive, bodyStyle: effectiveBody });
    }
  }

  const fieldClass = variant === "hero" ? "" : "";
  const gridClass =
    variant === "strip"
      ? "grid grid-cols-2 gap-2.5 md:grid-cols-[1fr_1fr_1fr_auto]"
      : "grid grid-cols-1 sm:grid-cols-3 gap-2.5";

  return (
    <div className={className}>
      <div className={gridClass}>
        <SearchableSelect
          placeholder="Select Year"
          options={ALL_YEARS.map(String)}
          value={year}
          onChange={pickYear}
          className={fieldClass}
        />
        <SearchableSelect
          placeholder="Select Make"
          options={makeOptions}
          value={make}
          onChange={pickMake}
          disabled={!year}
          className={fieldClass}
        />
        <SearchableSelect
          placeholder="Select Model"
          options={modelOptions}
          value={model}
          onChange={pickModel}
          disabled={!make}
          className={fieldClass}
        />
        {!strip && <SearchableSelect
          placeholder="Select Trim"
          options={trimOptions}
          value={trim}
          onChange={pickTrim}
          disabled={!model}
          className={fieldClass}
        />}
        {!strip && <SearchableSelect
          placeholder="Select Engine"
          options={engineOptions}
          value={engine}
          onChange={pickEngine}
          disabled={!trim}
          className={fieldClass}
        />}

        <button
          type="button"
          onClick={handleSubmit}
          disabled={!strip && !canSearch}
          className="rounded-lg bg-brand-600 hover:bg-brand-700 active:bg-brand-800 disabled:bg-zinc-200 disabled:text-zinc-500 text-white font-semibold py-3 px-4 flex items-center justify-center gap-2 transition-colors text-sm whitespace-nowrap"
        >
          <Search className="h-4 w-4 shrink-0" />
          <span className={strip ? "" : "lg:hidden"}>Find Parts</span>
          {!strip && <span className="hidden lg:inline">Search</span>}
        </button>
      </div>

      {/* Drive Type / Body Style — shown only "if available" (more than one option) */}
      {(showDriveType || showBodyStyle) && (
        <div className="mt-2.5 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {showDriveType && (
            <SearchableSelect
              placeholder="Select Drive Type"
              options={driveOptions}
              value={driveType}
              onChange={pickDriveType}
            />
          )}
          {showBodyStyle && (
            <SearchableSelect
              placeholder="Select Body Style"
              options={bodyOptions}
              value={bodyStyle}
              onChange={setBodyStyle}
            />
          )}
        </div>
      )}

      <p aria-live="polite" className={`mt-2.5 text-xs text-center sm:text-left ${hint && !canSearch ? "font-semibold text-brand-700" : "text-zinc-500"}`}>
        {strip
          ? hint && !canSearch ? hint : "Year, make and model is enough. We confirm trim and engine from your VIN."
          : year && make && model && trim && engine
          ? `${year} ${make} ${model} ${trim} · ${engine}${effectiveDrive ? ` · ${effectiveDrive}` : ""}${effectiveBody ? ` · ${effectiveBody}` : ""}`
          : "Select your vehicle step by step — each field narrows the next."}
      </p>
    </div>
  );
}
