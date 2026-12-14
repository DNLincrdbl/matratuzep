import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero, Container, SectionHead } from "@/components/page-hero";
import { SpecRows, TipGrid } from "@/components/blocks";
import { OrderBand } from "@/components/order-band";

export const metadata: Metadata = {
  title: "Építőanyagok",
  description:
    "Falazóanyagok, kötőanyagok, homok, sóder és zúzottkő építkezéshez és felújításhoz Bátonyterenyén. Szakmai tanácsok és házhoz szállítás.",
};

export default function Page() {
  return (
    <>
      <PageHero
        title="Építőanyagok"
        lead="Alapozástól a vakolásig: ami egy családi ház építéséhez vagy felújításához kell, azt egy helyen megtalálja, és el is visszük a munkaterületre."
        image="/images/foto/tegla-raklapon.jpg"
        alt="Raklapra rakott tégla egy épülő házban"
        position="30% 55%"
      />

      <section className="py-16 sm:py-32">
        <Container>
          <SectionHead
            title="Termékkörök"
            lead="A készlet a szezonhoz és a kereslethez igazodik. Ha konkrét terméket keres, hívjon fel: megmondjuk, van-e raktáron, vagy mikorra tudjuk beszerezni."
          />
          <div className="mt-10 sm:mt-14">
            <SpecRows
              rows={[
                {
                  name: "Falazóanyagok",
                  tag: "Falak, válaszfalak, kerítés",
                  text: "Tégla és falazóblokk teherhordó falakhoz, válaszfalelemek belső terekhez. Segítünk kiszámolni a darabszámot a falfelület és a falvastagság alapján.",
                },
                {
                  name: "Kötőanyagok",
                  tag: "Beton, habarcs, vakolat",
                  text: "Cement, mész és zsákos szárazkeverékek. A zsákos anyagot raklapon, fedett helyen tároljuk, hogy ne szívjon nedvességet.",
                },
                {
                  name: "Adalékanyagok",
                  tag: "Homok, sóder, zúzottkő",
                  text: (
                    <>
                      Betonhoz, falazáshoz, útalaphoz, ömlesztve, házhoz szállítva. Részletek és
                      mennyiségkalkulátor a{" "}
                      <Link href="/szorodo-anyag-szallitas" className="font-semibold text-blue-500 underline-offset-4 hover:underline">
                        szóródó anyagok oldalán
                      </Link>
                      .
                    </>
                  ),
                },
              ]}
            />
          </div>
        </Container>
      </section>

      <section className="px-3 sm:px-5">
        <div className="rounded-[28px] bg-ice-100 py-14 sm:rounded-[36px] sm:py-28">
          <Container>
            <SectionHead
              title="Mielőtt nekikezd"
              lead="Néhány bevált szabály a telepről, amivel pénzt és bosszúságot spórolhat meg."
            />
            <div className="mt-10 sm:mt-14 [&_li]:bg-white">
              <TipGrid
                tips={[
                  {
                    title: "Rendeljen ráhagyással",
                    text: "Falazóanyagból 5–10% tartalékkal számoljon a vágás és a törés miatt. A maradék jól jön a későbbi javításoknál.",
                  },
                  {
                    title: "A cement nem vár",
                    text: "Zsákos cementet száraz helyen, raklapon, a földtől elemelve tároljon, és lehetőleg néhány hónapon belül használja fel. A csomós cement már veszített a szilárdságából.",
                  },
                  {
                    title: "+5 °C alatt óvatosan",
                    text: "Fagyveszélyben ne betonozzon és ne falazzon fagyásgátló adalék nélkül. A friss beton és habarcs vize megfagyva szétfeszíti az anyagot.",
                  },
                  {
                    title: "Homok vagy sóder?",
                    text: "Falazáshoz és vakoláshoz homok, betonhoz homokos kavics (sóder), alaphoz és útalaphoz zúzottkő kell. Ha bizonytalan, mondja el, mit épít.",
                  },
                  {
                    title: "Egy szállítással olcsóbb",
                    text: "Ha előre összeírja, mire lesz szüksége az adott munkafázisban, az anyagot egy fordulóval vihetjük ki.",
                  },
                  {
                    title: "Készítse elő a lerakóhelyet",
                    text: "A lerakás helye legyen szilárd, tehergépjárművel megközelíthető, és ne legyen alatta vagy felette vezeték.",
                  },
                ]}
              />
            </div>
          </Container>
        </div>
      </section>

      <section className="py-16 sm:py-32">
        <Container>
          <Link
            href="/foldmunka"
            className="group flex flex-col justify-between gap-6 rounded-[28px] bg-navy-900 p-8 text-white sm:flex-row sm:items-center sm:p-12"
          >
            <div>
              <p className="text-sm font-semibold text-machine">Az építkezés első lépése</p>
              <p className="mt-2 text-[clamp(1.75rem,3.4vw,2.75rem)] font-extrabold leading-tight tracking-[-0.03em] [font-variation-settings:'wdth'_84]">
                Az alapot is kiássuk, saját gépekkel
              </p>
            </div>
            <span className="flex size-14 shrink-0 items-center justify-center rounded-full bg-white text-navy-900 transition-colors group-hover:bg-blue-500 group-hover:text-white">
              <ArrowUpRight className="size-6 transition-transform duration-300 group-hover:rotate-45" strokeWidth={1.75} aria-hidden="true" />
            </span>
          </Link>
        </Container>
      </section>

      <OrderBand title="Kérjen ajánlatot építőanyagra" />
    </>
  );
}
