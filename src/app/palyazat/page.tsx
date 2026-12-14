import type { Metadata } from "next";
import { ExternalLink } from "lucide-react";
import { PageHero, Container, SectionHead } from "@/components/page-hero";
import { LightboxGallery } from "@/components/lightbox-gallery";
import { company, grants } from "@/lib/site";

export const metadata: Metadata = {
  title: "Pályázat — Széchenyi 2020 támogatott projektek",
  description:
    "A Mátra Tüzép-Transz Kft. Európai Regionális Fejlesztési Alap és a Magyar Állam támogatásával megvalósult kapacitásbővítő beruházásai.",
};

export default function Page() {
  return (
    <>
      <PageHero
        title="Pályázat"
        lead="Az Európai Regionális Fejlesztési Alap és a Magyar Állam támogatásával megvalósult fejlesztéseink. Köszönjük a támogatást."
        image="/images/foto/fatarolo-telen.jpg"
        alt="Tüzelőanyag fedett tárolóban, télen"
        position="50% 60%"
      />
      <section className="py-16 sm:py-32">
        <Container>
          <SectionHead
            title="Támogatott projektjeink"
            lead={`Kedvezményezett: ${company.legalName}, 3078 Bátonyterenye, Rákóczi 3.`}
          />
          <ul className="mt-10 sm:mt-14 space-y-4">
            {grants.map((g) => (
              <li key={g.id} className="grid gap-8 rounded-[28px] bg-ice-100 p-6 sm:p-10 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <p className="text-sm font-semibold text-blue-500">{g.program}</p>
                  <h3 className="mt-2 text-[clamp(1.6rem,2.8vw,2.4rem)] font-extrabold leading-[1.02] tracking-[-0.03em] text-navy-900 [font-variation-settings:'wdth'_86]">
                    {g.title}
                  </h3>
                  {g.summary && <p className="mt-5 text-[16px] leading-relaxed text-ink-2">{g.summary}</p>}
                </div>
                <div className="flex flex-col gap-6 lg:col-span-5">
                  <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-navy-900/8">
                    <div className="col-span-2 bg-white p-5">
                      <dt className="text-sm text-ink-3">{g.amountLabel}</dt>
                      <dd className="mt-1 text-3xl font-extrabold tabular-nums tracking-tight text-navy-900">{g.amount}</dd>
                    </div>
                    <div className="bg-white p-5">
                      <dt className="text-sm text-ink-3">Támogatás mértéke</dt>
                      <dd className="mt-1 text-lg font-bold tabular-nums text-navy-900">{g.rate ?? "–"}</dd>
                    </div>
                    <div className="bg-white p-5">
                      <dt className="text-sm text-ink-3">Befejezés</dt>
                      <dd className="mt-1 text-lg font-bold tabular-nums text-navy-900">{g.finished ?? g.year}</dd>
                    </div>
                  </dl>
                  <LightboxGallery
                    className="!columns-1"
                    items={[{ src: g.image, w: g.imageW, h: g.imageH, alt: `${g.title} — tájékoztató tábla` }]}
                  />
                </div>
              </li>
            ))}
          </ul>
          <a
            href="https://www.palyazat.gov.hu"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex min-h-11 items-center gap-2 text-[15px] font-semibold text-blue-500 hover:underline"
          >
            További információ: palyazat.gov.hu
            <ExternalLink className="size-4" strokeWidth={1.75} aria-hidden="true" />
          </a>
        </Container>
      </section>
    </>
  );
}
