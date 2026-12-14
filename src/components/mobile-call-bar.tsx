import { MapPin, Phone } from "lucide-react";
import { company, mapsLink } from "@/lib/site";

/** Mobilon mindig kéznél: telefonos rendelés és útvonal */
export function MobileCallBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-[1fr_auto] gap-2 border-t border-navy-900/10 bg-white/95 p-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] backdrop-blur md:hidden">
      <a
        href={company.mobile.href}
        className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-machine font-semibold text-navy-900 active:scale-[0.98]"
      >
        <Phone className="size-5" strokeWidth={1.75} aria-hidden="true" />
        Rendelés telefonon
      </a>
      <a
        href={mapsLink}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-navy-900 px-4 font-medium text-white active:scale-[0.98]"
      >
        <MapPin className="size-5" strokeWidth={1.75} aria-hidden="true" />
        Útvonal
      </a>
    </div>
  );
}
