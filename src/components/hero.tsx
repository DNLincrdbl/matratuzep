import Image from "next/image";
import { Clock, MapPin, Phone } from "lucide-react";
import { company } from "@/lib/site";
import { MOUNTAIN_VIEWBOX } from "./logo";
import { LOGO_MOUNTAIN, LOGO_SILHOUETTE } from "@/lib/logo-paths";
import { OpenBadge } from "./open-badge";
import { PillLink } from "./pill-link";

/**
 * Főoldali hero: fotó → a logó Mátra-hegye → kivágott farakás előtér.
 * Így a hegy a rönkrakás *mögül* emelkedik ki.
 */
export function Hero() {
  const photo = "object-cover object-[50%_62%]";
  return (
    <section className="px-3 pb-3 pt-[72px] sm:px-5 sm:pb-5 sm:pt-[92px]">
      <div className="relative h-[calc(100svh-84px)] min-h-[600px] overflow-hidden rounded-[28px] bg-ice-100 sm:h-[calc(100svh-112px)] sm:min-h-[640px] sm:rounded-[36px]">
        <Image
          data-hero-image
          src="/images/hero/farakas.jpg"
          alt="Rönkrakás havas fenyőerdő előtt, téli ködben"
          fill
          priority
          sizes="100vw"
          className={photo}
        />

        {/* A logó hegye ködös hegytömegként, a farakás mögött */}
        <div className="absolute inset-x-0 bottom-[30%] flex justify-center">
          <svg
            data-hero-mountain
            viewBox={MOUNTAIN_VIEWBOX}
            overflow="visible"
            aria-hidden="true"
            className="hero-mountain w-[160%] max-w-none shrink-0 sm:w-[118%] lg:w-[104%]"
          >
            <defs>
              <linearGradient id="hero-sil" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#3d93cf" stopOpacity="0.62" />
                <stop offset="0.55" stopColor="#7fb4dc" stopOpacity="0.38" />
                <stop offset="1" stopColor="#dde9f3" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path d={LOGO_SILHOUETTE} fill="url(#hero-sil)" />
            <path d={LOGO_MOUNTAIN} fill="#ffffff" fillOpacity="0.92" fillRule="evenodd" />
          </svg>
        </div>

        <Image
          src="/images/hero/farakas-eloter.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className={`${photo} pointer-events-none`}
        />

        {/* finom alsó sötétítés az információs sáv alá */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-navy-950/55 to-transparent" />

        <div className="relative flex h-full flex-col px-5 pb-5 pt-10 sm:px-10 sm:pb-8 sm:pt-14 lg:px-14">
          <div className="hero-in grid gap-6 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
            <h1 className="text-[clamp(2.5rem,6.3vw,6.4rem)] font-extrabold uppercase leading-[0.98] tracking-[-0.04em] text-navy-900 [font-variation-settings:'wdth'_82]">
              Tüzelő és
              <br />
              építőanyag
              <br />
              a Mátra lábánál
            </h1>
            <div className="max-w-md lg:pb-2">
              <p className="text-base leading-relaxed text-ink-2 sm:text-[17px]">
                Tűzifa, saját gyártású fabrikett, építőanyag és sóder Bátonyterenyéről, házhoz
                szállítva. Földmunkát saját gépekkel vállalunk. 2003 óta.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <PillLink href={company.mobile.href} variant="dark" icon={Phone}>
                  Rendelés telefonon
                </PillLink>
                <span className="hidden sm:contents">
                  <PillLink href="/tuzelo" variant="light">
                    Tüzelő
                  </PillLink>
                </span>
              </div>
              <div className="mt-3 inline-flex rounded-full bg-white/90 px-4 py-1 shadow-sm backdrop-blur md:hidden">
                <OpenBadge />
              </div>
            </div>
          </div>

          <div className="hero-in mt-auto hidden md:block" style={{ animationDelay: "120ms" }}>
            <dl className="grid max-w-3xl grid-cols-3 divide-x divide-navy-900/8 rounded-2xl bg-white/95 p-1.5 text-sm shadow-[0_12px_40px_-16px_rgba(0,21,46,0.5)] backdrop-blur">
              <div className="flex items-start gap-3 px-4 py-3">
                <Clock className="mt-0.5 size-[18px] shrink-0 text-blue-500" strokeWidth={1.75} aria-hidden="true" />
                <div>
                  <dt className="text-ink-3">Nyitvatartás</dt>
                  <dd className="mt-0.5 font-medium text-navy-900">
                    <OpenBadge />
                  </dd>
                </div>
              </div>
              <div className="flex items-start gap-3 px-4 py-3">
                <Phone className="mt-0.5 size-[18px] shrink-0 text-blue-500" strokeWidth={1.75} aria-hidden="true" />
                <div>
                  <dt className="text-ink-3">Telefonos rendelés</dt>
                  <dd className="mt-1 font-medium tabular-nums text-navy-900">
                    <a href={company.phone.href} className="hover:text-blue-500">{company.phone.display}</a>
                  </dd>
                </div>
              </div>
              <div className="flex items-start gap-3 px-4 py-3">
                <MapPin className="mt-0.5 size-[18px] shrink-0 text-blue-500" strokeWidth={1.75} aria-hidden="true" />
                <div>
                  <dt className="text-ink-3">Telephely</dt>
                  <dd className="mt-1 font-medium text-navy-900">{company.address.full}</dd>
                </div>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
