import type { Metadata } from "next";
import { PageHero, Container, SectionHead } from "@/components/page-hero";
import { SpecRows, TipGrid } from "@/components/blocks";
import { MaterialCalculator } from "@/components/material-calculator";
import { OrderBand } from "@/components/order-band";

export const metadata: Metadata = {
  title: "Szóródó anyag szállítás — homok, sóder, zúzottkő, termőföld",
  description:
    "Homok, sóder, zúzottkő, kavics és termőföld házhoz szállítása Bátonyterenyéről. Mennyiségkalkulátor, szemcseméretek és rétegrendek érthetően.",
};

export default function Page() {
  return (
    <>
      <PageHero
        title="Szóródó anyag"
        lead="Homok, sóder, zúzottkő, kavics és termőföld ömlesztve, házhoz szállítva. Megmondjuk, melyik anyag kell a munkához, és mennyi."
        image="/images/foto/kotrogep-banya.jpg"
        alt="Kotrógép kanala zúzottkő-halmon, alkonyatkor"
        position="50% 60%"
      />

      <section className="py-16 sm:py-32">
        <Container>
          <SectionHead
            title="Melyik anyag mire való?"
            lead={
              <>
                A szám a szemcseméretet jelöli milliméterben: a <strong className="font-semibold text-navy-900">0/24</strong> például
                0 és 24 mm közötti szemcsék keveréke. A pontos frakciókról és a készletről telefonon tájékoztatunk.
              </>
            }
          />
          <div className="mt-10 sm:mt-14">
            <SpecRows
              rows={[
                { name: "Homok", tag: "Finom szemcse, 0/2–0/4", text: "Falazó- és vakolóhabarcshoz, esztrichhez, térkő és járólap ágyazásához, homokozóba." },
                { name: "Sóder", tag: "Homokos kavics, jellemzően 0/16, 0/24", text: "A beton alapanyaga: alapozás, födém, járda, aljzatbeton. Cementtel és vízzel keverve szilárdul." },
                { name: "Zúzottkő", tag: "Tört kő, éles szemcsék", text: "Az éles szemcsék tömörítve egymásba akadnak, ezért teherbíró: útalap, kocsibeálló, térkő alá, tereprendezéshez." },
                { name: "Mosott kavics", tag: "Lekerekített, homokmentes", text: "Szivárgó és dréncső köré, csapadékvíz elvezetéshez, díszburkolatnak, kerti utakra." },
                { name: "Termőföld", tag: "Humuszos feltalaj", text: "Gyep- és kertalapításhoz, ágyásokhoz, tereprendezés utáni felső réteghez." },
              ]}
            />
          </div>
        </Container>
      </section>

      <section className="pb-16 sm:pb-32">
        <Container>
          <SectionHead
            title="Mennyit rendeljen?"
            lead="Adja meg a terület méreteit és a rétegvastagságot. Zúzottkőnél és sódernél 10% tömörödési ráhagyással számolunk."
          />
          <div className="mt-10 sm:mt-14">
            <MaterialCalculator />
          </div>
        </Container>
      </section>

      <section className="px-3 sm:px-5">
        <div className="rounded-[28px] bg-ice-100 py-14 sm:rounded-[36px] sm:py-28">
          <Container>
            <SectionHead title="Bevált rétegrendek" lead="Tájékoztató vastagságok a leggyakoribb munkákhoz. Rossz teherbírású talajnál vagy nagy terhelésnél vastagabb alap kell." />
            <div className="mt-10 sm:mt-14 [&_li]:bg-white">
              <TipGrid
                tips={[
                  { title: "Kocsibeálló", text: "20–30 cm zúzottkő alap, 10 cm-es rétegenként tömörítve, rá 3–5 cm ágyazó zúzalék, végül a térkő." },
                  { title: "Kerti út, járda", text: "10–15 cm tömörített zúzottkő alap, 3–5 cm ágyazóréteg. A szegélykő megakadályozza, hogy szétcsússzon." },
                  { title: "Térkő ágyazás", text: "Az ágyazóréteg 3–5 cm, egyenletes vastagságú legyen. Vastagabb ágyazatban a kő idővel megsüllyed." },
                  { title: "Gyepalapítás", text: "Legalább 10–20 cm termőföld. Terítés után hengerezze és öntözze meg, hagyja ülepedni vetés előtt." },
                  { title: "Szivárgó", text: "A dréncsövet körben legalább 10–15 cm mosott kavics vegye körül, geotextíliába csomagolva, hogy ne iszaposodjon el." },
                  { title: "Lerakás", text: "Jelölje ki előre a helyet: szilárd, sík terület kell, ahová a jármű be tud állni, és ahol billentéskor nincs felette vezeték." },
                ]}
              />
            </div>
          </Container>
        </div>
      </section>

      <div className="h-16 sm:h-32" />
      <OrderBand title="Rendeljen szóródó anyagot telefonon" />
    </>
  );
}
