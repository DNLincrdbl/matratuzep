import type { Metadata } from "next";
import Image from "next/image";
import { PageHero, Container, SectionHead } from "@/components/page-hero";
import { CheckList, TipGrid } from "@/components/blocks";
import { FirewoodCalculator } from "@/components/firewood-calculator";
import { OrderBand } from "@/components/order-band";

export const metadata: Metadata = {
  title: "Tüzelő — tűzifa és fabrikett",
  description:
    "Hasított tűzifa és saját gyártású fabrikett Bátonyterenyéről, házhoz szállítva. Fafajták fűtőértéke, erdei köbméter, nedvességtartalom és tárolás.",
};

/* Légszáraz (≈15–20% nedvesség) fa, 1 erdei m³ ≈ 0,65 m³ tömör fa, ≈4,1 kWh/kg — tájékoztató értékek */
const species = [
  { name: "Gyertyán", kwh: 2100, note: "Nagyon kemény, egyenletes, hosszan tartó parázs." },
  { name: "Akác", kwh: 2050, note: "Lassan ég, erős hőt ad, kevés a hamuja. Kályhába az egyik legjobb." },
  { name: "Bükk", kwh: 1900, note: "Szép, egyenletes láng, könnyen hasad, jól szárad." },
  { name: "Tölgy", kwh: 1850, note: "Sokáig ég, de alaposan ki kell száradnia, legalább két évig." },
  { name: "Nyír", kwh: 1750, note: "Könnyen gyullad, kellemes illata van. Begyújtáshoz ideális." },
  { name: "Fenyő", kwh: 1350, note: "Gyorsan, nagy lánggal ég, gyantás. Inkább csak alágyújtósnak." },
  { name: "Nyár, fűz", kwh: 1200, note: "Puha fa, gyorsan elég. Kiegészítő tüzelőnek való." },
];
const max = Math.max(...species.map((s) => s.kwh));
const nf = new Intl.NumberFormat("hu-HU");

export default function Page() {
  return (
    <>
      <PageHero
        title="Tüzelő"
        lead="Hasított tűzifa és saját présünkből származó fabrikett. Segítünk kiszámolni, mennyi kell, és időben házhoz visszük, mielőtt beköszönt a fagy."
        image="/images/foto/kandallo-fa.jpg"
        alt="Hasított tűzifa felrakva egy kandalló mellett"
        position="50% 45%"
      />

      {/* Tűzifa + fabrikett */}
      <section className="py-16 sm:py-32">
        <Container>
          <SectionHead
            title="Két tüzelő, egy telepről"
            lead="A hagyományos tűzifa és a préselt fabrikett jól kiegészíti egymást: a fa adja a hangulatot és a nagy hőt, a brikett a hosszú, egyenletes égést."
          />
          <div className="mt-10 sm:mt-14 grid gap-4 lg:grid-cols-2">
            <article className="overflow-hidden rounded-[28px] bg-ice-100">
              <div className="relative aspect-[16/9]">
                <Image src="/images/foto/hasabfa.jpg" alt="Hasított tűzifa rakásban" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
              </div>
              <div className="p-6 sm:p-10">
                <h3 className="text-4xl font-extrabold tracking-[-0.03em] text-navy-900 [font-variation-settings:'wdth'_84]">Tűzifa</h3>
                <p className="mt-4 text-[17px] leading-relaxed text-ink-2">
                  Kemény lombos fát forgalmazunk, kuglizva és hasítva. A pillanatnyi fafajtákról,
                  hosszakról és árakról telefonon adunk pontos tájékoztatást.
                </p>
                <div className="mt-6">
                  <CheckList
                    items={[
                      "Erdei köbméterben mérve, hogy az ajánlatok összehasonlíthatók legyenek",
                      "Kályhába és kazánba illő hosszra vágva, igény szerint hasítva",
                      "Rakodás saját daruval és homlokrakodóval, kiszállítás házhoz",
                    ]}
                  />
                </div>
              </div>
            </article>
            <article className="on-dark overflow-hidden rounded-[28px] bg-navy-900 text-white">
              <div className="relative aspect-[16/9]">
                <Image src="/images/foto/fatarolo-telen.jpg" alt="Tüzelőanyag fedett tárolóban, télen" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
              </div>
              <div className="p-6 sm:p-10">
                <p className="text-sm font-semibold text-machine">Saját gyártás 2018 óta</p>
                <h3 className="mt-2 text-4xl font-extrabold tracking-[-0.03em] [font-variation-settings:'wdth'_84]">Fabrikett</h3>
                <p className="mt-4 text-[17px] leading-relaxed text-blue-200">
                  Két GSRS-2018 hidraulikus présünkön a fafeldolgozás során keletkező fűrészporból
                  készül, nagy nyomással, ragasztó- és adalékanyag nélkül.
                </p>
                <div className="mt-6">
                  <CheckList
                    tone="dark"
                    items={[
                      "10% körüli nedvesség, ezért tömegre vetítve több hőt ad, mint a tűzifa",
                      "Kevés hamu és füst, egyenletes, hosszan tartó égés",
                      "Harmadannyi tárolóhely ugyanannyi fűtési energiához",
                      "Tűzifával vegyesen is tüzelhető, kályhában és kazánban egyaránt",
                    ]}
                  />
                </div>
              </div>
            </article>
          </div>
        </Container>
      </section>

      {/* Fafajták */}
      <section className="pb-16 sm:pb-32">
        <Container>
          <SectionHead
            title="Melyik fa mennyi hőt ad?"
            lead="Egy kilogramm száraz fa fűtőértéke fajtától függetlenül nagyjából azonos. A különbséget a sűrűség adja: egy köbméter akác jóval nehezebb, mint egy köbméter nyár."
          />
          <figure className="mt-10 sm:mt-14 rounded-[28px] ring-1 ring-navy-900/8 p-6 sm:p-10">
            <figcaption className="mb-8 flex flex-wrap items-baseline justify-between gap-2">
              <span className="text-lg font-bold text-navy-900">Fűtőérték erdei köbméterenként</span>
              <span className="text-sm text-ink-3">kWh, légszáraz fa, kerekített tájékoztató értékek</span>
            </figcaption>
            <ul className="space-y-5">
              {species.map((s, i) => (
                <li key={s.name} className="grid gap-x-6 gap-y-2 md:grid-cols-[9rem_minmax(0,1fr)_minmax(0,18rem)] md:items-center">
                  <span className="text-[17px] font-bold text-navy-900">{s.name}</span>
                  <span className="flex items-center gap-3">
                    <span className="h-3 flex-1 overflow-hidden rounded-full bg-ice-100">
                      <span
                        className={`block h-full rounded-full ${i < 2 ? "bg-blue-500" : "bg-blue-200"}`}
                        style={{ width: `${(s.kwh / max) * 100}%` }}
                      />
                    </span>
                    <span className="w-14 text-right text-sm font-semibold tabular-nums text-navy-900">{nf.format(s.kwh)}</span>
                  </span>
                  <span className="text-sm leading-relaxed text-ink-3">{s.note}</span>
                </li>
              ))}
            </ul>
          </figure>
        </Container>
      </section>

      {/* Mértékegységek */}
      <section className="px-3 sm:px-5">
        <div className="rounded-[28px] bg-ice-100 py-14 sm:rounded-[36px] sm:py-28">
          <Container>
            <SectionHead
              title="Erdei köbméter, ömlesztett, mázsa"
              lead="A tűzifa ára csak akkor hasonlítható össze, ha tudja, milyen mértékegységben kapja. Ugyanannyi fa háromféle számmal is leírható."
            />
            <dl className="mt-10 sm:mt-14 grid gap-3 sm:grid-cols-3 sm:gap-4">
              {[
                ["1 erdei m³", "1 × 1 × 1 méteres, szabályosan rakott farakás, a hasábok közti hézagokkal együtt. A tüzépi kereskedelem alapegysége."],
                ["≈ 0,65 m³ tömör fa", "Ennyi tényleges faanyag van egy erdei köbméterben. A többi levegő a hasábok között."],
                ["≈ 1,5 m³ ömlesztett", "Ugyanez a fa szórva, például platón. Ömlesztve többnek látszik, de nem több."],
              ].map(([k, v]) => (
                <div key={k} className="rounded-[24px] bg-white p-6 sm:p-8">
                  <dt className="text-3xl font-extrabold tracking-[-0.03em] text-blue-500 [font-variation-settings:'wdth'_84]">{k}</dt>
                  <dd className="mt-3 text-[16px] leading-relaxed text-ink-2">{v}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-6 max-w-3xl text-[15px] leading-relaxed text-ink-3">
              Egy erdei köbméter légszáraz keményfa nagyjából 6–7 mázsa (600–700 kg). Tömegre vett
              fánál a nedvesség is súly: a frissen vágott fa akár másfélszer nehezebb, mint a száraz.
            </p>
          </Container>
        </div>
      </section>

      {/* Tippek */}
      <section className="py-16 sm:py-32">
        <Container>
          <SectionHead
            title="Száraz fa, tiszta kémény"
            lead="A nedves fa hőjének jó része a víz elpárologtatására megy el, a maradék kátrányként a kéményben rakódik le. Néhány tanács, hogy ez ne így legyen."
          />
          <div className="mt-10 sm:mt-14">
            <TipGrid
              tips={[
                {
                  title: "20% alatti nedvesség",
                  text: "Így ég jól a fa. A frissen vágott fa 40–60% vizet tartalmaz. Ha egy szezonnal előre vásárol, nálunk már száradó fát vihet haza.",
                },
                {
                  title: "Így ismeri fel a száraz fát",
                  text: "A bütüje repedezett, a kérge könnyen leválik, és két hasábot összeütve csengő, nem tompa hangot ad.",
                },
                {
                  title: "Szellős, fedett tárolás",
                  text: "Fedje le felülről, de oldalt hagyja szellőzni. A rakás alját emelje el 10–15 cm-re a talajtól, és ne tapassza a falhoz.",
                },
                {
                  title: "Hasítva gyorsabban szárad",
                  text: "A hasított fa a megnövelt felületen sokkal gyorsabban adja le a nedvességet, mint az egész kugli.",
                },
                {
                  title: "Rendeljen nyár végén",
                  text: "Ősszel mindenki egyszerre kér tüzelőt. Augusztusban, szeptemberben rövidebb a várakozás, és a fa is tovább szárad önnél.",
                },
                {
                  title: "Brikett a hideg napokra",
                  text: "A fabrikettet esti „rátételre” érdemes használni: lassan ég, így a parázs reggelig kitart.",
                },
              ]}
            />
          </div>
        </Container>
      </section>

      {/* Kalkulátor */}
      <section className="pb-16 sm:pb-32">
        <Container>
          <SectionHead title="Mennyi tüzelő kell önnek?" lead="Egy kocka egy erdei köbméter. Váltson fabrikettre, és nézze meg, mennyi kell abból ugyanarra a télre." />
          <div className="mt-10 sm:mt-14">
            <FirewoodCalculator />
          </div>
        </Container>
      </section>

      <OrderBand title="Rendelje meg telefonon a téli tüzelőt" />
    </>
  );
}
