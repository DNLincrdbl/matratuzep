import { Check, Lightbulb } from "lucide-react";

/** Pipás lista — termékjellemzőkhöz */
export function CheckList({ items, tone = "light" }: { items: readonly React.ReactNode[]; tone?: "light" | "dark" }) {
  return (
    <ul className="space-y-3">
      {items.map((t, i) => (
        <li key={i} className="flex gap-3 text-[16px] leading-relaxed">
          <span
            className={`mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full ${
              tone === "dark" ? "bg-white/10 text-machine" : "bg-ice-100 text-blue-500"
            }`}
          >
            <Check className="size-3.5" strokeWidth={2.5} aria-hidden="true" />
          </span>
          <span className={tone === "dark" ? "text-blue-200" : "text-ink-2"}>{t}</span>
        </li>
      ))}
    </ul>
  );
}

/** Szakmai tippek kártyákban */
export function TipGrid({ tips }: { tips: readonly { title: string; text: React.ReactNode }[] }) {
  return (
    <ul className="grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
      {tips.map((t) => (
        <li key={t.title} className="rounded-[24px] bg-ice-100 p-6 sm:p-7">
          <Lightbulb className="size-6 text-blue-500" strokeWidth={1.5} aria-hidden="true" />
          <h3 className="mt-4 text-xl font-bold tracking-tight text-navy-900">{t.title}</h3>
          <p className="mt-2 text-[15px] leading-relaxed text-ink-2">{t.text}</p>
        </li>
      ))}
    </ul>
  );
}

/** Kétoszlopos definíciós sorok (pl. anyag → felhasználás) */
export function SpecRows({
  rows,
}: {
  rows: readonly { name: string; tag?: string; text: React.ReactNode }[];
}) {
  return (
    <dl className="divide-y divide-navy-900/10 border-y border-navy-900/10">
      {rows.map((r) => (
        <div key={r.name} className="grid gap-2 py-6 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] sm:gap-8">
          <dt>
            <span className="text-2xl font-extrabold tracking-tight text-navy-900 [font-variation-settings:'wdth'_88]">
              {r.name}
            </span>
            {r.tag && <span className="mt-1 block text-sm font-semibold text-blue-500">{r.tag}</span>}
          </dt>
          <dd className="text-[16px] leading-relaxed text-ink-2">{r.text}</dd>
        </div>
      ))}
    </dl>
  );
}
