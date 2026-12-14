import type { Metadata } from "next";
import Image from "next/image";
import { PageHero, Container, SectionHead } from "@/components/page-hero";
import { SpecRows } from "@/components/blocks";
import { OrderBand } from "@/components/order-band";

export const metadata: Metadata = {
  title: "Földmunka — alapásás, tereprendezés, árokásás",
  description:
    "Alapásás, pince- és medenceásás, közműárok, tereprendezés, föld és törmelék elszállítása saját gépekkel Bátonyterenyén és környékén.",
};

const steps = [
  { t: "Helyszíni felmérés", d: "Megnézzük a terepet, a talajt, a megközelítést és azt, hogy hová kerülhet a kitermelt föld." },
  { t: "Ajánlat", d: "A felmérés alapján átlátható ajánlatot adunk a munkára, a szállításra és a szükséges anyagokra." },
  { t: "Kivitelezés", d: "Saját gépekkel és saját gépkezelőkkel dolgozunk, így nem kell más ütemezésére várni." },
  { t: "Elszállítás, rendezés", d: "A felesleges földet elszállítjuk, és ha kell, sódert, zúzottkövet vagy termőföldet hozunk helyette." },
];

export default function Page() {
  return (
    <>
      <PageHero
        title="Földmunka"
        lead="Alapásástól a tereprendezésig. Saját gépparkkal dolgozunk, a kitermelt földet elszállítjuk, és a visszatöltéshez szükséges anyagot is mi hozzuk."
        image="/images/foto/kotrogep-mezo.jpg"
        alt="Kotrógép árokásás közben, mezőn"
        position="50% 50%"
      />

      <section className="py-16 sm:py-32">
        <Container>
          <SectionHead title="Amit vállalunk" lead="Családi házas és kisebb ipari munkák Bátonyterenyén és a környező településeken." />
          <div className="mt-10 sm:mt-14">
            <SpecRows
              rows={[
                { name: "Alapásás", tag: "Családi ház, melléképület, garázs", text: "Sáv- és lemezalap kiemelése a terv szerinti mélységben, a földkiemelés elszállításával." },
                { name: "Pince és medence", tag: "Nagyobb tömegű kiemelés", text: "Munkagödör kiemelése, a rézsű kialakítása és a föld deponálása vagy elszállítása." },
                { name: "Közműárok", tag: "Víz, csatorna, kábel, dréncső", text: "Árokásás a vezeték nyomvonalán, a visszatöltéshez szükséges homokkal és kaviccsal." },
                { name: "Tereprendezés", tag: "Feltöltés, szintezés", text: "Udvar, kert, kocsibeálló szintre hozása, feltöltése és előkészítése burkoláshoz vagy füvesítéshez." },
                { name: "Rakodás, szállítás", tag: "Föld, törmelék, szóródó anyag", text: "Homlokrakodóval rakodunk, a kitermelt földet és a bontási anyagot elszállítjuk." },
              ]}
            />
          </div>
        </Container>
      </section>

      <section className="px-3 sm:px-5">
        <div className="on-dark grid overflow-hidden rounded-[28px] bg-navy-900 text-white sm:rounded-[36px] lg:grid-cols-2">
          <div className="relative min-h-[320px]">
            <Image src="/images/foto/kotrogep-meres.jpg" alt="Terepfelmérés kotrógép mellett" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover object-[30%_50%]" />
          </div>
          <div className="p-6 py-14 sm:p-12 lg:p-16">
            <h2 className="text-[clamp(2.1rem,4vw,3.5rem)] font-extrabold leading-[0.95] tracking-[-0.035em] [font-variation-settings:'wdth'_84]">
              Így dolgozunk
            </h2>
            <ol className="mt-10 space-y-8">
              {steps.map((s, i) => (
                <li key={s.t} className="grid grid-cols-[3rem_1fr] gap-4">
                  <span className="text-4xl font-extrabold leading-none tabular-nums text-machine [font-variation-settings:'wdth'_80]">{i + 1}</span>
                  <div>
                    <h3 className="text-xl font-bold">{s.t}</h3>
                    <p className="mt-1.5 text-[16px] leading-relaxed text-blue-200">{s.d}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-32">
        <Container>
          <div className="grid gap-8 rounded-[28px] bg-ice-100 p-6 sm:p-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] lg:items-center">
            <h2 className="text-[clamp(1.9rem,3.6vw,3rem)] font-extrabold leading-[0.98] tracking-[-0.03em] text-navy-900 [font-variation-settings:'wdth'_84]">
              Ásás előtt: közműegyeztetés
            </h2>
            <div className="space-y-4 text-[17px] leading-relaxed text-ink-2">
              <p>
                A föld alatt futó gáz-, víz-, elektromos és távközlési vezetékek sérülése
                életveszélyes és drága. Mielőtt gép kerül a telekre, tudni kell, hol húzódnak.
              </p>
              <p>
                A vezetékek helyéről az e-közmű rendszeren keresztül, illetve közvetlenül a
                szolgáltatóktól kérhet tájékoztatást. A felmérésnél ezt közösen átnézzük.
              </p>
            </div>
          </div>
        </Container>
      </section>

      <OrderBand title="Kérjen felmérést földmunkára" />
    </>
  );
}
