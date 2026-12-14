import { Mail, Phone } from "lucide-react";
import { company } from "@/lib/site";
import { DrawnMountain } from "./drawn-mountain";
import { PillLink } from "./pill-link";

/** Rendelési sáv: a régi oldal piros figyelmeztetése helyett, ugyanazzal az üzenettel */
export function OrderBand({ title = "Telefonos megrendeléseket felveszünk" }: { title?: string }) {
  return (
    <section className="px-3 sm:px-5">
      <div className="on-dark relative overflow-hidden rounded-[28px] bg-blue-500 px-6 py-12 text-white sm:rounded-[36px] sm:px-12 sm:py-16 lg:px-16">
        <DrawnMountain className="pointer-events-none absolute -bottom-[6%] -right-[4%] w-[80%] text-white/30 sm:w-[55%]" strokeWidth={1.6} />
        <div className="relative grid gap-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
          <div>
            <h2 className="max-w-2xl text-[clamp(2rem,4.4vw,3.75rem)] font-extrabold leading-[0.98] tracking-[-0.035em] [font-variation-settings:'wdth'_84]">
              {title}
            </h2>
            <p className="mt-5 max-w-xl text-[17px] leading-relaxed text-white/85">
              Mondja meg, mire van szüksége, mennyit és hová: egyeztetjük a szállítás idejét, és
              kiszállítjuk. Hétköznap 7:30 és 15:30, szombaton 7:30 és 11:30 között hívhat.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
            <PillLink href={company.mobile.href} variant="machine" icon={Phone}>
              <span className="tabular-nums">{company.mobile.display}</span>
            </PillLink>
            <PillLink href={company.phone.href} variant="light" icon={Phone}>
              <span className="tabular-nums">{company.phone.display}</span>
            </PillLink>
            <a href={`mailto:${company.email}`} className="inline-flex min-h-11 items-center gap-2 px-2 text-[15px] font-semibold text-white/90 hover:text-white">
              <Mail className="size-[18px]" strokeWidth={1.75} aria-hidden="true" />
              {company.email}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
