import Link from "next/link";
import { company, nav } from "@/lib/site";
import { DrawnMountain } from "./drawn-mountain";
import { Logo } from "./logo";

export function Footer() {
  return (
    <footer className="on-dark relative mx-3 mb-3 mt-16 rounded-[28px] bg-navy-900 text-ice-100 sm:mx-5 sm:mb-5 sm:mt-32 sm:rounded-[36px]">
      <div className="relative mx-auto max-w-[1320px] px-5 pb-10 pt-16 sm:px-8 sm:pt-20">
        <DrawnMountain className="pointer-events-none mx-auto mb-10 sm:mb-14 w-full max-w-5xl text-blue-400/70" strokeWidth={1.2} />
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Logo tone="white" className="h-12 w-auto" />
            <p className="mt-6 max-w-sm text-[15px] leading-relaxed text-blue-200">
              Tüzéptelep Bátonyterenyén 2003 óta. Tűzifa, fabrikett, építőanyag, szóródó anyag
              szállítás és földmunka egy helyen.
            </p>
          </div>
          <nav aria-label="Lábléc navigáció" className="md:col-span-3">
            <h2 className="text-sm font-bold text-white">Oldalak</h2>
            <ul className="mt-2 grid grid-cols-2 gap-x-6 text-[15px] md:mt-4 md:grid-cols-1">
              {nav.map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className="inline-block py-2.5 text-white/90 transition-colors hover:text-blue-200 md:py-1">
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <address className="not-italic md:col-span-4">
            <h2 className="text-sm font-bold text-white">Elérhetőség</h2>
            <ul className="mt-2 text-[15px] md:mt-4 md:space-y-1">
              <li className="py-2.5 md:py-1">{company.address.full}</li>
              <li>
                Telefon:{" "}
                <a className="inline-block py-2.5 tabular-nums hover:text-blue-200 md:py-1" href={company.phone.href}>
                  {company.phone.display}
                </a>
              </li>
              <li>
                Mobil:{" "}
                <a className="inline-block py-2.5 tabular-nums hover:text-blue-200 md:py-1" href={company.mobile.href}>
                  {company.mobile.display}
                </a>
              </li>
              <li>
                <a className="inline-block py-2.5 hover:text-blue-200 md:py-1" href={`mailto:${company.email}`}>
                  {company.email}
                </a>
              </li>
              <li className="py-2.5 text-blue-200 md:pt-2">Ügyvezető: {company.manager}</li>
            </ul>
          </address>
        </div>

        <div className="mt-10 sm:mt-14 flex flex-col gap-6 border-t border-white/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-blue-200">© {company.name} Minden jog fenntartva.</p>
          <Link
            href="/palyazat"
            className="inline-flex items-center gap-3 self-start rounded-lg bg-white px-4 py-2.5 text-sm font-medium text-navy-900 transition-colors hover:bg-ice-100"
          >
            <span className="inline-flex size-6 items-center justify-center rounded-full bg-blue-500 text-[10px] font-bold text-white">
              EU
            </span>
            Széchenyi 2020 támogatott projektek
          </Link>
        </div>
      </div>
    </footer>
  );
}
