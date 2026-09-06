"use client";

import { useState, useCallback } from "react";
import { MdContentCopy, MdCheck, MdSwapVert } from "react-icons/md";

interface Props {
  locale?: string;
}

interface UnitDef {
  label: string;
  toBase: (v: number) => number;
  fromBase: (v: number) => number;
}

type CategoryKey =
  | "length"
  | "weight"
  | "temperature"
  | "area"
  | "volume"
  | "speed"
  | "storage"
  | "time"
  | "pressure";

interface Category {
  labelEs: string;
  labelEn: string;
  units: UnitDef[];
}

const linear =
  (factor: number): Pick<UnitDef, "toBase" | "fromBase"> => ({
    toBase: (v) => v * factor,
    fromBase: (v) => v / factor,
  });

const CATEGORIES: Record<CategoryKey, Category> = {
  length: {
    labelEs: "Longitud",
    labelEn: "Length",
    units: [
      { label: "Nanómetro (nm)", ...linear(1e-9) },
      { label: "Micrómetro (μm)", ...linear(1e-6) },
      { label: "Milímetro (mm)", ...linear(0.001) },
      { label: "Centímetro (cm)", ...linear(0.01) },
      { label: "Metro (m)", ...linear(1) },
      { label: "Kilómetro (km)", ...linear(1000) },
      { label: "Pulgada (in)", ...linear(0.0254) },
      { label: "Pie (ft)", ...linear(0.3048) },
      { label: "Yarda (yd)", ...linear(0.9144) },
      { label: "Milla (mi)", ...linear(1609.344) },
      { label: "Milla náutica", ...linear(1852) },
      { label: "Año luz", ...linear(9.461e15) },
    ],
  },
  weight: {
    labelEs: "Masa / Peso",
    labelEn: "Mass / Weight",
    units: [
      { label: "Microgramo (μg)", ...linear(1e-9) },
      { label: "Miligramo (mg)", ...linear(1e-6) },
      { label: "Gramo (g)", ...linear(0.001) },
      { label: "Kilogramo (kg)", ...linear(1) },
      { label: "Tonelada métrica (t)", ...linear(1000) },
      { label: "Onza (oz)", ...linear(0.028349523) },
      { label: "Libra (lb)", ...linear(0.45359237) },
      { label: "Stone (st)", ...linear(6.35029318) },
      { label: "Tonelada corta (US)", ...linear(907.18474) },
      { label: "Tonelada larga (UK)", ...linear(1016.0469) },
    ],
  },
  temperature: {
    labelEs: "Temperatura",
    labelEn: "Temperature",
    units: [
      {
        label: "Celsius (°C)",
        toBase: (v) => v,
        fromBase: (v) => v,
      },
      {
        label: "Fahrenheit (°F)",
        toBase: (v) => (v - 32) * (5 / 9),
        fromBase: (v) => v * (9 / 5) + 32,
      },
      {
        label: "Kelvin (K)",
        toBase: (v) => v - 273.15,
        fromBase: (v) => v + 273.15,
      },
      {
        label: "Rankine (°R)",
        toBase: (v) => (v - 491.67) * (5 / 9),
        fromBase: (v) => (v + 273.15) * (9 / 5),
      },
    ],
  },
  area: {
    labelEs: "Área",
    labelEn: "Area",
    units: [
      { label: "mm²", ...linear(1e-6) },
      { label: "cm²", ...linear(1e-4) },
      { label: "m²", ...linear(1) },
      { label: "km²", ...linear(1e6) },
      { label: "Hectárea (ha)", ...linear(1e4) },
      { label: "Acre", ...linear(4046.856) },
      { label: "Pulgada² (in²)", ...linear(6.4516e-4) },
      { label: "Pie² (ft²)", ...linear(0.092903) },
      { label: "Yarda² (yd²)", ...linear(0.836127) },
      { label: "Milla² (mi²)", ...linear(2.589988e6) },
    ],
  },
  volume: {
    labelEs: "Volumen",
    labelEn: "Volume",
    units: [
      { label: "Mililitro (ml)", ...linear(0.001) },
      { label: "Litro (l)", ...linear(1) },
      { label: "Metro cúbico (m³)", ...linear(1000) },
      { label: "Centímetro cúbico (cm³)", ...linear(0.001) },
      { label: "Cucharadita (US tsp)", ...linear(0.00492892) },
      { label: "Cucharada (US tbsp)", ...linear(0.01478676) },
      { label: "Taza (US cup)", ...linear(0.236588) },
      { label: "Pinta (US pt)", ...linear(0.473176) },
      { label: "Cuarto (US qt)", ...linear(0.946353) },
      { label: "Galón (US gal)", ...linear(3.785411) },
      { label: "Pinta (UK pt)", ...linear(0.568261) },
      { label: "Galón (UK gal)", ...linear(4.54609) },
      { label: "Onza fluida (US fl oz)", ...linear(0.029574) },
    ],
  },
  speed: {
    labelEs: "Velocidad",
    labelEn: "Speed",
    units: [
      { label: "m/s", ...linear(1) },
      { label: "km/h", ...linear(1 / 3.6) },
      { label: "mph", ...linear(0.44704) },
      { label: "Nudo (kn)", ...linear(0.514444) },
      { label: "Pie/s (ft/s)", ...linear(0.3048) },
      { label: "Mach (a nivel del mar)", ...linear(340.29) },
      { label: "Velocidad de la luz (c)", ...linear(2.997924e8) },
    ],
  },
  storage: {
    labelEs: "Almacenamiento digital",
    labelEn: "Digital storage",
    units: [
      { label: "Bit (b)", ...linear(1) },
      { label: "Byte (B)", ...linear(8) },
      { label: "Kilobyte (KB)", ...linear(8 * 1024) },
      { label: "Megabyte (MB)", ...linear(8 * 1024 ** 2) },
      { label: "Gigabyte (GB)", ...linear(8 * 1024 ** 3) },
      { label: "Terabyte (TB)", ...linear(8 * 1024 ** 4) },
      { label: "Petabyte (PB)", ...linear(8 * 1024 ** 5) },
      { label: "Kibibyte (KiB)", ...linear(8 * 1000) },
      { label: "Mebibyte (MiB)", ...linear(8 * 1000 ** 2) },
      { label: "Gibibyte (GiB)", ...linear(8 * 1000 ** 3) },
      { label: "Kilobit (Kb)", ...linear(1000) },
      { label: "Megabit (Mb)", ...linear(1e6) },
      { label: "Gigabit (Gb)", ...linear(1e9) },
    ],
  },
  time: {
    labelEs: "Tiempo",
    labelEn: "Time",
    units: [
      { label: "Nanosegundo (ns)", ...linear(1e-9) },
      { label: "Microsegundo (μs)", ...linear(1e-6) },
      { label: "Milisegundo (ms)", ...linear(0.001) },
      { label: "Segundo (s)", ...linear(1) },
      { label: "Minuto (min)", ...linear(60) },
      { label: "Hora (h)", ...linear(3600) },
      { label: "Día (d)", ...linear(86400) },
      { label: "Semana", ...linear(604800) },
      { label: "Mes (30 días)", ...linear(2592000) },
      { label: "Año (365 días)", ...linear(31536000) },
      { label: "Década", ...linear(315360000) },
      { label: "Siglo", ...linear(3153600000) },
    ],
  },
  pressure: {
    labelEs: "Presión",
    labelEn: "Pressure",
    units: [
      { label: "Pascal (Pa)", ...linear(1) },
      { label: "Kilopascal (kPa)", ...linear(1000) },
      { label: "Megapascal (MPa)", ...linear(1e6) },
      { label: "Bar", ...linear(1e5) },
      { label: "Milibar (mbar)", ...linear(100) },
      { label: "PSI (lb/in²)", ...linear(6894.757) },
      { label: "Atmósfera (atm)", ...linear(101325) },
      { label: "mmHg (Torr)", ...linear(133.322) },
    ],
  },
};

const CAT_KEYS = Object.keys(CATEGORIES) as CategoryKey[];

function fmt(n: number): string {
  if (!isFinite(n)) return "—";
  const abs = Math.abs(n);
  if (abs === 0) return "0";
  if (abs >= 1e15 || (abs < 1e-6 && abs > 0)) return n.toExponential(6);
  if (abs >= 1000) return n.toLocaleString("en-US", { maximumFractionDigits: 6 });
  return n.toPrecision(7).replace(/\.?0+$/, "");
}

export default function UnitConverter({ locale }: Props) {
  const isEs = locale === "es";
  const [cat, setCat] = useState<CategoryKey>("length");
  const [fromIdx, setFromIdx] = useState(4);
  const [toIdx, setToIdx] = useState(3);
  const [value, setValue] = useState("1");
  const [copied, setCopied] = useState<number | null>(null);

  const category = CATEGORIES[cat];
  const units = category.units;

  const numVal = parseFloat(value.replace(",", "."));

  const convert = useCallback(
    (srcIdx: number, dstIdx: number, v: number): number => {
      const base = units[srcIdx].toBase(v);
      return units[dstIdx].fromBase(base);
    },
    [units]
  );

  const result = isNaN(numVal) ? null : convert(fromIdx, toIdx, numVal);

  const copyResult = (val: number, idx: number) => {
    navigator.clipboard.writeText(fmt(val));
    setCopied(idx);
    setTimeout(() => setCopied(null), 1500);
  };

  const swap = () => {
    setFromIdx(toIdx);
    setToIdx(fromIdx);
  };

  const allResults =
    !isNaN(numVal)
      ? units.map((_, i) => ({ label: units[i].label, val: convert(fromIdx, i, numVal) }))
      : null;

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2">
        {CAT_KEYS.map((k) => (
          <button
            key={k}
            onClick={() => {
              setCat(k);
              setFromIdx(k === "temperature" ? 0 : 4 < CATEGORIES[k].units.length ? 4 : 0);
              setToIdx(k === "temperature" ? 1 : 3 < CATEGORIES[k].units.length ? 3 : 1);
              setValue("1");
            }}
            className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors ${
              cat === k
                ? "bg-primary text-background"
                : "bg-surface/60 text-text-muted hover:text-text"
            }`}
          >
            {isEs ? CATEGORIES[k].labelEs : CATEGORIES[k].labelEn}
          </button>
        ))}
      </div>

      <div className="grid gap-3 sm:grid-cols-[1fr_auto_1fr]">
        <div className="space-y-2">
          <label className="block text-xs font-semibold text-text-muted uppercase tracking-wider">
            {isEs ? "Desde" : "From"}
          </label>
          <select
            value={fromIdx}
            onChange={(e) => setFromIdx(Number(e.target.value))}
            className="w-full rounded-xl border border-border/30 bg-surface/60 px-3 py-2.5 text-sm text-white outline-none focus:border-primary/50"
          >
            {units.map((u, i) => (
              <option key={i} value={i}>
                {u.label}
              </option>
            ))}
          </select>
          <input
            type="number"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder="1"
            className="w-full rounded-xl border border-border/30 bg-surface/60 px-4 py-2.5 text-xl font-bold text-white outline-none focus:border-primary/50"
          />
        </div>

        <div className="flex items-center justify-center pt-6">
          <button
            onClick={swap}
            className="rounded-xl border border-border/30 bg-surface/60 p-2.5 text-text-muted transition-colors hover:border-primary/40 hover:text-primary"
            title={isEs ? "Intercambiar" : "Swap"}
          >
            <MdSwapVert className="text-xl" />
          </button>
        </div>

        <div className="space-y-2">
          <label className="block text-xs font-semibold text-text-muted uppercase tracking-wider">
            {isEs ? "Hasta" : "To"}
          </label>
          <select
            value={toIdx}
            onChange={(e) => setToIdx(Number(e.target.value))}
            className="w-full rounded-xl border border-border/30 bg-surface/60 px-3 py-2.5 text-sm text-white outline-none focus:border-primary/50"
          >
            {units.map((u, i) => (
              <option key={i} value={i}>
                {u.label}
              </option>
            ))}
          </select>
          <div className="flex items-center justify-between rounded-xl border border-primary/30 bg-primary/5 px-4 py-2.5">
            <span className="text-xl font-bold text-white">
              {result !== null ? fmt(result) : "—"}
            </span>
            {result !== null && (
              <button
                onClick={() => copyResult(result, -1)}
                className="ml-2 rounded-lg p-1 text-text-muted/60 transition-colors hover:text-primary"
              >
                {copied === -1 ? <MdCheck className="text-primary" /> : <MdContentCopy />}
              </button>
            )}
          </div>
        </div>
      </div>

      {allResults && (
        <div className="rounded-2xl border border-border/20 bg-surface/30 overflow-hidden">
          <p className="border-b border-border/20 px-4 py-2.5 text-xs font-semibold text-text-muted uppercase tracking-wider">
            {isEs ? "Todos los resultados" : "All results"} ({isEs ? "desde" : "from"}{" "}
            {units[fromIdx].label})
          </p>
          <div className="divide-y divide-border/10 max-h-80 overflow-y-auto">
            {allResults.map(({ label, val }, i) => (
              <div
                key={i}
                className={`flex items-center justify-between px-4 py-2.5 transition-colors hover:bg-primary/5 ${
                  i === fromIdx ? "bg-primary/5" : ""
                }`}
              >
                <span className="text-sm text-text-muted">{label}</span>
                <div className="flex items-center gap-2">
                  <span className={`text-sm font-semibold ${i === fromIdx ? "text-primary" : "text-white"}`}>
                    {fmt(val)}
                  </span>
                  <button
                    onClick={() => copyResult(val, i)}
                    className="rounded p-0.5 text-text-muted/40 transition-colors hover:text-primary"
                  >
                    {copied === i ? (
                      <MdCheck className="text-sm text-primary" />
                    ) : (
                      <MdContentCopy className="text-sm" />
                    )}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
