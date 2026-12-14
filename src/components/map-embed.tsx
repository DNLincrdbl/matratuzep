"use client";

import { useState } from "react";
import { MapPin } from "lucide-react";
import { company, mapsEmbed, mapsLink } from "@/lib/site";
import { MountainMark } from "./logo";

/** A Google Térkép csak kattintásra töltődik be (sütik és sebesség miatt) */
export function MapEmbed({ className = "" }: { className?: string }) {
  const [on, setOn] = useState(false);
  return (
    <div className={`relative overflow-hidden rounded-[28px] bg-ice-100 ${className}`}>
      {on ? (
        <iframe
          title={`Térkép: ${company.address.full}`}
          src={mapsEmbed}
          className="absolute inset-0 size-full border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-5 p-6 text-center">
          <MountainMark className="w-2/3 max-w-sm text-blue-500/15" />
          <div className="-mt-10 flex size-14 items-center justify-center rounded-full bg-blue-500 text-white shadow-lg">
            <MapPin className="size-6" strokeWidth={1.75} aria-hidden="true" />
          </div>
          <p className="text-lg font-bold text-navy-900">{company.address.full}</p>
          <div className="flex flex-wrap justify-center gap-2">
            <button
              type="button"
              onClick={() => setOn(true)}
              className="h-11 rounded-full bg-navy-900 px-5 text-[15px] font-semibold text-white transition-colors hover:bg-blue-500"
            >
              Térkép betöltése
            </button>
            <a
              href={mapsLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center rounded-full bg-white px-5 text-[15px] font-semibold text-navy-900 ring-1 ring-navy-900/10 hover:bg-ice-200"
            >
              Útvonaltervezés
            </a>
          </div>
          <p className="max-w-xs text-xs text-ink-3">A térkép a Google szolgáltatása, betöltéskor sütiket helyezhet el.</p>
        </div>
      )}
    </div>
  );
}
