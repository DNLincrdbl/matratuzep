"use client";

import { fmt, hours, weekOrder } from "@/lib/site";
import { useOpenStatus } from "./use-open-status";

/** Nyitvatartás zománctáblán, a mai nap kiemelve */
export function HoursSign({ className = "" }: { className?: string }) {
  const status = useOpenStatus();
  return (
    <div className={`enamel p-6 sm:p-7 ${className}`}>
      <Screws />
      <div className="flex items-baseline justify-between gap-4">
        <h2 className="display-soft text-2xl text-navy-900">Nyitvatartás</h2>
        <span
          className={`text-sm font-medium tabular-nums ${
            status === null ? "opacity-0" : status.open ? "text-emerald-700" : "text-ink-3"
          }`}
        >
          {status?.open ? "Most nyitva" : status ? "Most zárva" : "–"}
        </span>
      </div>
      <dl className="mt-4 divide-y divide-navy-900/8 text-[15px]">
        {weekOrder.map((i) => {
          const d = hours[i];
          const today = status?.today === i;
          return (
            <div
              key={i}
              className={`-mx-2 flex items-center justify-between rounded-md px-2 py-2 ${
                today ? "bg-ice-100 font-semibold text-navy-900" : "text-ink-2"
              }`}
            >
              <dt className="capitalize">
                {d.label}
                {today && <span className="sr-only"> (ma)</span>}
              </dt>
              <dd className="tabular-nums">
                {d.open === null || d.close === null ? "zárva" : `${fmt(d.open)}–${fmt(d.close)}`}
              </dd>
            </div>
          );
        })}
      </dl>
    </div>
  );
}

export function Screws() {
  const s = "absolute size-1.5 rounded-full bg-navy-900/25 shadow-[inset_0_1px_0_rgba(255,255,255,0.6)]";
  return (
    <span aria-hidden="true">
      <span className={`${s} left-3 top-3`} />
      <span className={`${s} right-3 top-3`} />
      <span className={`${s} bottom-3 left-3`} />
      <span className={`${s} bottom-3 right-3`} />
    </span>
  );
}
