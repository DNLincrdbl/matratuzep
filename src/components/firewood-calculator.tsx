"use client";

import { useId, useMemo, useState } from "react";
import { Phone } from "lucide-react";
import { company } from "@/lib/site";

/*
 * Tájékoztató becslés, a hazai gyakorlatban szokásos értékekkel:
 * - fajlagos hőigény: szigeteletlen ~220, átlagos ~150, jól szigetelt ~90 kWh/m²/év
 * - 1 erdei m³ (rakott) keményfa ≈ 0,65 m³ tömör fa ≈ 450 kg, 20% nedvesség alatt
 *   ~4,0 kWh/kg; 70% hatásfokú kályhával ≈ 1275 kWh hasznos hő
 * - fabrikett ~4,8 kWh/kg, 75% hatásfokkal ≈ 3,6 kWh/kg hasznos hő
 */
const INSULATION = [
  { id: "regi", label: "Szigeteletlen", hint: "régi vályog- vagy téglaház", kwh: 220 },
  { id: "atlag", label: "Átlagos", hint: "részben felújított", kwh: 150 },
  { id: "jo", label: "Jól szigetelt", hint: "új vagy hőszigetelt", kwh: 90 },
] as const;
const SHARE = [
  { id: "fo", label: "Fő fűtés", value: 1 },
  { id: "kieg", label: "Kiegészítő fűtés", value: 0.4 },
] as const;
const WOOD_KWH_PER_M3 = 1275;
const BRIQ_KWH_PER_KG = 3.6;

const nf = new Intl.NumberFormat("hu-HU", { maximumFractionDigits: 1 });
const nf0 = new Intl.NumberFormat("hu-HU", { maximumFractionDigits: 0 });

export function FirewoodCalculator() {
  const id = useId();
  const [area, setArea] = useState(100);
  const [ins, setIns] = useState<(typeof INSULATION)[number]["id"]>("atlag");
  const [share, setShare] = useState<(typeof SHARE)[number]["id"]>("fo");
  const [fuel, setFuel] = useState<"fa" | "brikett">("fa");

  const r = useMemo(() => {
    const kwh = area * INSULATION.find((i) => i.id === ins)!.kwh * SHARE.find((s) => s.id === share)!.value;
    const m3 = kwh / WOOD_KWH_PER_M3;
    const kg = kwh / BRIQ_KWH_PER_KG;
    return { kwh, m3, kg };
  }, [area, ins, share]);

  const fill = ((area - 30) / (300 - 30)) * 100;
  const low = fuel === "fa" ? r.m3 * 0.85 : (r.kg * 0.85) / 1000;
  const high = fuel === "fa" ? r.m3 * 1.15 : (r.kg * 1.15) / 1000;

  return (
    <div className="grid overflow-hidden rounded-[28px] bg-white ring-1 ring-navy-900/8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
      <form className="space-y-8 p-6 sm:p-10" onSubmit={(e) => e.preventDefault()}>
        <fieldset>
          <legend className="text-sm font-medium text-ink-2">Tüzelőanyag</legend>
          <div className="mt-3 inline-flex rounded-full bg-ice-100 p-1">
            {(
              [
                ["fa", "Tűzifa"],
                ["brikett", "Fabrikett"],
              ] as const
            ).map(([v, l]) => (
              <label
                key={v}
                className={`cursor-pointer rounded-full px-5 py-2.5 text-[15px] transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-blue-500 ${
                  fuel === v ? "bg-navy-900 font-medium text-white" : "text-ink-2 hover:text-navy-900"
                }`}
              >
                <input
                  type="radio"
                  name={`${id}-fuel`}
                  value={v}
                  checked={fuel === v}
                  onChange={() => setFuel(v)}
                  className="sr-only"
                />
                {l}
              </label>
            ))}
          </div>
        </fieldset>

        <div>
          <div className="flex items-baseline justify-between">
            <label htmlFor={`${id}-area`} className="text-sm font-medium text-ink-2">
              Fűtött alapterület
            </label>
            <output htmlFor={`${id}-area`} className="text-2xl font-semibold tabular-nums text-navy-900">
              {area} m²
            </output>
          </div>
          <input
            id={`${id}-area`}
            type="range"
            min={30}
            max={300}
            step={5}
            value={area}
            onChange={(e) => setArea(Number(e.target.value))}
            className="slider mt-3 w-full"
            style={{ ["--fill" as string]: `${fill}%` }}
          />
        </div>

        <fieldset>
          <legend className="text-sm font-medium text-ink-2">Az épület hőszigetelése</legend>
          <div className="mt-3 grid gap-2 sm:grid-cols-3">
            {INSULATION.map((o) => (
              <label
                key={o.id}
                className={`cursor-pointer rounded-2xl px-4 py-3 ring-1 transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-blue-500 ${
                  ins === o.id ? "bg-ice-100 ring-blue-500" : "ring-navy-900/10 hover:bg-ice-100/60"
                }`}
              >
                <input
                  type="radio"
                  name={`${id}-ins`}
                  value={o.id}
                  checked={ins === o.id}
                  onChange={() => setIns(o.id)}
                  className="sr-only"
                />
                <span className="block text-[15px] font-medium text-navy-900">{o.label}</span>
                <span className="block text-xs text-ink-3">{o.hint}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend className="text-sm font-medium text-ink-2">Mivel fűt?</legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {SHARE.map((o) => (
              <label
                key={o.id}
                className={`cursor-pointer rounded-full px-4 py-2.5 text-[15px] ring-1 transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-blue-500 ${
                  share === o.id
                    ? "bg-ice-100 font-medium text-navy-900 ring-blue-500"
                    : "text-ink-2 ring-navy-900/10 hover:bg-ice-100/60"
                }`}
              >
                <input
                  type="radio"
                  name={`${id}-share`}
                  value={o.id}
                  checked={share === o.id}
                  onChange={() => setShare(o.id)}
                  className="sr-only"
                />
                {o.label}
              </label>
            ))}
          </div>
        </fieldset>
      </form>

      <div className="relative flex flex-col bg-navy-900 p-6 text-white sm:p-10">
        <p className="text-sm text-blue-200">Becsült igény egy fűtési szezonra</p>
        <p className="mt-2 flex flex-wrap items-baseline gap-x-3" aria-live="polite">
          <span className="text-[clamp(3rem,7vw,5.5rem)] font-extrabold leading-none tracking-[-0.04em] tabular-nums [font-variation-settings:'wdth'_80]">
            {nf.format(low)}–{nf.format(high)}
          </span>
          <span className="text-2xl font-medium text-blue-200">
            {fuel === "fa" ? "erdei m³" : "tonna"}
          </span>
        </p>
        <p className="mt-3 max-w-md text-[15px] leading-relaxed text-blue-200">
          {fuel === "fa"
            ? `Légszáraz keményfával, ${nf0.format(r.kwh)} kWh éves hőigénnyel számolva.`
            : `Ez nagyjából ${nf.format(r.m3)} erdei m³ tűzifát vált ki, harmadannyi tárolóhelyen.`}
        </p>

        <Woodpile m3={r.m3} />

        <div className="mt-auto flex flex-col gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-xs text-xs leading-relaxed text-blue-200/80">
            Tájékoztató becslés. A tényleges fogyasztás a kályhától, a fa fajtájától és a téltől függ.
          </p>
          <a
            href={company.mobile.href}
            className="group inline-flex h-12 shrink-0 items-center gap-2 self-start rounded-full bg-machine py-1.5 pl-5 pr-1.5 text-[15px] font-semibold text-navy-900 transition-colors hover:bg-[#ffe03a]"
          >
            Megrendelem
            <span className="flex size-9 items-center justify-center rounded-full bg-navy-900 text-white">
              <Phone className="size-4" strokeWidth={1.75} aria-hidden="true" />
            </span>
          </a>
        </div>
      </div>
    </div>
  );
}

/* ── Farakás: minden blokk egy 1×1×1 m-es erdei köbméter, elölről nézve ── */

function rand(seed: number) {
  const x = Math.sin(seed * 9301 + 49297) * 233280;
  return x - Math.floor(x);
}

const LOGS = Array.from({ length: 16 }, (_, i) => {
  const col = i % 4;
  const row = Math.floor(i / 4);
  const r2 = (n: number) => Math.round(n * 100) / 100;
  return {
    cx: r2(6.5 + col * 12.3 + (rand(i) - 0.5) * 2),
    cy: r2(6.5 + row * 12.3 + (rand(i + 50) - 0.5) * 2),
    r: r2(5.2 + rand(i + 99) * 1.1),
    rot: Math.round(rand(i + 7) * 360),
  };
});

function Cube({ index, part = 1 }: { index: number; part?: number }) {
  return (
    <svg
      viewBox="0 0 50 50"
      className="size-full"
      style={{
        clipPath: part < 1 ? `inset(${(1 - part) * 100}% 0 0 0)` : undefined,
        animation: `rise 0.45s var(--ease-out) both`,
        animationDelay: `${Math.min(index, 20) * 18}ms`,
      }}
      aria-hidden="true"
    >
      <rect x="0" y="0" width="50" height="50" rx="2" fill="#2a1c12" />
      {LOGS.map((l, i) => (
        <g key={i} transform={`rotate(${l.rot} ${l.cx} ${l.cy})`}>
          <circle cx={l.cx} cy={l.cy} r={l.r + 0.6} fill="#5b3d26" />
          <circle cx={l.cx} cy={l.cy} r={l.r} fill={i % 3 === 0 ? "#e8c896" : "#ecd3a8"} />
          <circle cx={l.cx} cy={l.cy} r={Math.round(l.r * 66) / 100} fill="none" stroke="#c9a06a" strokeWidth="0.45" />
          <circle cx={l.cx} cy={l.cy} r={Math.round(l.r * 36) / 100} fill="none" stroke="#c9a06a" strokeWidth="0.4" />
          <line
            x1={l.cx}
            y1={l.cy}
            x2={Math.round((l.cx + l.r * 0.85) * 100) / 100}
            y2={l.cy}
            stroke="#b98d57"
            strokeWidth="0.35"
          />
        </g>
      ))}
    </svg>
  );
}

function Woodpile({ m3 }: { m3: number }) {
  const shown = Math.min(m3, 30);
  const full = Math.floor(shown);
  const part = shown - full;
  const cells = [...Array.from({ length: full }, () => 1), ...(part > 0.05 ? [part] : [])];
  return (
    <figure className="my-8">
      <div className="flex flex-wrap-reverse content-start items-end gap-1.5" style={{ minHeight: 96 }}>
        {cells.map((p, i) => (
          <div key={`${i}-${p === 1 ? "f" : "p"}`} className="size-11 sm:size-12">
            <Cube index={i} part={p} />
          </div>
        ))}
      </div>
      <figcaption className="mt-3 text-xs text-blue-200/80">
        Egy kocka = 1 erdei m³ (1 × 1 × 1 m rakott fa)
        {m3 > 30 ? ", az ábra 30 m³-nél megáll" : ""}
      </figcaption>
    </figure>
  );
}
