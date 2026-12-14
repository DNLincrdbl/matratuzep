"use client";

import { useId, useState } from "react";

/* Laza (ömlesztett) halmazsűrűségek — tájékoztató értékek */
const MATERIALS = [
  { id: "homok", label: "Homok", t: 1.5, use: "falazás, vakolás, térkő ágyazat" },
  { id: "soder", label: "Sóder (homokos kavics)", t: 1.75, use: "betonozás, alapozás" },
  { id: "zuzottko", label: "Zúzottkő", t: 1.6, use: "útalap, kocsibeálló, drénezés" },
  { id: "kavics", label: "Mosott kavics", t: 1.6, use: "szivárgó, díszburkolat" },
  { id: "termofold", label: "Termőföld", t: 1.3, use: "kert, gyep, tereprendezés" },
] as const;

const nf = new Intl.NumberFormat("hu-HU", { maximumFractionDigits: 1 });

function Num({
  id,
  label,
  unit,
  value,
  onChange,
  step = 0.5,
}: {
  id: string;
  label: string;
  unit: string;
  value: number;
  onChange: (n: number) => void;
  step?: number;
}) {
  return (
    <div>
      <label htmlFor={id} className="text-sm font-medium text-ink-2">
        {label}
      </label>
      <div className="mt-2 flex h-12 items-center rounded-xl bg-white ring-1 ring-navy-900/12 focus-within:ring-2 focus-within:ring-blue-500">
        <input
          id={id}
          type="number"
          inputMode="decimal"
          min={0}
          step={step}
          value={Number.isFinite(value) ? value : ""}
          onChange={(e) => onChange(parseFloat(e.target.value))}
          className="h-full w-full min-w-0 rounded-xl bg-transparent px-4 text-lg tabular-nums text-navy-900 outline-none"
        />
        <span className="pr-4 text-sm text-ink-3">{unit}</span>
      </div>
    </div>
  );
}

export function MaterialCalculator() {
  const id = useId();
  const [len, setLen] = useState(10);
  const [wid, setWid] = useState(3);
  const [cm, setCm] = useState(15);
  const [mat, setMat] = useState<(typeof MATERIALS)[number]["id"]>("zuzottko");
  const m = MATERIALS.find((x) => x.id === mat)!;
  const compact = mat === "zuzottko" || mat === "soder" ? 1.1 : 1;
  const ok = [len, wid, cm].every((v) => Number.isFinite(v) && v > 0);
  const m3 = ok ? len * wid * (cm / 100) * compact : 0;
  const t = m3 * m.t;

  return (
    <div className="grid overflow-hidden rounded-[28px] bg-ice-100 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
      <form className="space-y-6 p-6 sm:p-10" onSubmit={(e) => e.preventDefault()}>
        <fieldset>
          <legend className="text-sm font-medium text-ink-2">Anyag</legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {MATERIALS.map((o) => (
              <label
                key={o.id}
                className={`cursor-pointer rounded-full px-4 py-2.5 text-[15px] ring-1 transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-blue-500 ${
                  mat === o.id
                    ? "bg-navy-900 font-medium text-white ring-navy-900"
                    : "bg-white text-ink-2 ring-navy-900/10 hover:text-navy-900"
                }`}
              >
                <input
                  type="radio"
                  name={`${id}-mat`}
                  value={o.id}
                  checked={mat === o.id}
                  onChange={() => setMat(o.id)}
                  className="sr-only"
                />
                {o.label}
              </label>
            ))}
          </div>
          <p className="mt-3 text-sm text-ink-3">Jellemző felhasználás: {m.use}</p>
        </fieldset>
        <div className="grid gap-4 sm:grid-cols-3">
          <Num id={`${id}-l`} label="Hosszúság" unit="m" value={len} onChange={setLen} />
          <Num id={`${id}-w`} label="Szélesség" unit="m" value={wid} onChange={setWid} />
          <Num id={`${id}-d`} label="Rétegvastagság" unit="cm" value={cm} onChange={setCm} step={1} />
        </div>
      </form>
      <div className="flex flex-col justify-between gap-8 bg-blue-500 p-6 text-white sm:p-10" aria-live="polite">
        <div>
          <p className="text-sm text-blue-200">Szükséges mennyiség</p>
          <p className="mt-2 text-[clamp(3rem,6vw,4.75rem)] font-extrabold leading-none tracking-[-0.04em] tabular-nums [font-variation-settings:'wdth'_80]">
            {nf.format(m3)} <span className="text-2xl font-medium tracking-normal">m³</span>
          </p>
          <p className="mt-3 text-lg tabular-nums">≈ {nf.format(t)} tonna</p>
        </div>
        <p className="text-xs leading-relaxed text-white/80">
          {compact > 1 ? "10% tömörödési ráhagyással. " : ""}
          Laza halmazsűrűséggel ({nf.format(m.t)} t/m³) számolt, tájékoztató érték.
        </p>
      </div>
    </div>
  );
}
