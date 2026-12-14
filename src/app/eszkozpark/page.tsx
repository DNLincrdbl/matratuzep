import type { Metadata } from "next";
import Link from "next/link";
import { PageHero, Container, SectionHead } from "@/components/page-hero";
import { OrderBand } from "@/components/order-band";
import { machines } from "@/lib/site";

export const metadata: Metadata = {
  title: "Eszközpark",
  description:
    "Volvo L120H homlokrakodó, Loglift 105 ZT rönkrakodó daru, két GSRS-2018 fabrikettáló prés és Tire Tech Q100 gyártósor. Saját gépek, bérgép és alvállalkozó nélkül.",
};

const details: Record<string, { what: string[]; grant: string }> = {
  "Volvo L120H": {
    what: ["Szóródó anyag és tüzelő rakodása járművekre", "Anyagmozgatás és depózás a telepen", "Földmunkáknál rakodás és tereprendezés"],
    grant: "GINOP-1.2.3-8-3-4-16-2017-01301",
  },
  "Loglift 105 ZT": {
    what: ["Rönkfa lerakodása és mozgatása", "A tűzifa-feldolgozás alapanyag-ellátása", "Hosszú, nehéz faanyag biztonságos kezelése"],
    grant: "GINOP-1.2.2-16-2017-01731",
  },
  "GSRS-2018 (2 db)": {
    what: ["Fabrikett gyártása fűrészporból és faaprítékból", "Préselés nagy nyomással, kötőanyag nélkül", "A feldolgozási melléktermék teljes hasznosítása"],
    grant: "GINOP-1.2.2-16-2017-01731",
  },
  "Tire Tech Q100": {
    what: ["Új típusú, nagyobb hozzáadott értékű termékek gyártása", "Gyártói kapacitás bővítése a kisterenyei telephelyen"],
    grant: "GINOP-1.2.2-15-2015-01432",
  },
};

export default function Page() {
  return (
    <>
      <PageHero
        title="Eszközpark"
        lead="Minden gépünk a saját telepünkön dolgozik. Nem kell bérgépre vagy alvállalkozóra várni, ezért tudunk gyorsan reagálni a megrendelésekre."
        image="/images/foto/homlokrakodo.jpg"
        alt="Homlokrakodó munka közben"
        position="40% 50%"
      />
      <section className="py-16 sm:py-32">
        <Container>
          <SectionHead
            title="A gépek, amelyekkel dolgozunk"
            lead="A géppark nagy része 2017 és 2018 között, uniós és hazai támogatással bővült. A beruházások célja a kapacitás növelése és a költségek csökkentése volt."
          />
          <ul className="mt-10 sm:mt-14 divide-y divide-navy-900/10 border-y border-navy-900/10">
            {machines.map((m) => {
              const d = details[m.name];
              return (
                <li key={m.name} className="grid gap-6 py-10 lg:grid-cols-12 lg:gap-10">
                  <div className="lg:col-span-5">
                    <p className="text-sm font-semibold text-blue-500">{m.kind}</p>
                    <h3 className="mt-2 text-[clamp(2.25rem,4.4vw,3.75rem)] font-extrabold leading-none tracking-[-0.035em] text-navy-900 [font-variation-settings:'wdth'_82]">
                      {m.name}
                    </h3>
                    <p className="mt-4 text-sm tabular-nums text-ink-3">Üzemben {m.since} óta</p>
                  </div>
                  <div className="lg:col-span-7">
                    <p className="text-[17px] leading-relaxed text-ink-2">{m.note}</p>
                    <ul className="mt-5 flex flex-wrap gap-2">
                      {d.what.map((w) => (
                        <li key={w} className="rounded-full bg-ice-100 px-4 py-2 text-[15px] text-navy-900">
                          {w}
                        </li>
                      ))}
                    </ul>
                    <p className="mt-5 text-sm text-ink-3">
                      Beszerzés:{" "}
                      <Link href="/palyazat" className="inline-block py-2.5 font-semibold text-blue-500 underline-offset-4 hover:underline">
                        {d.grant}
                      </Link>
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
        </Container>
      </section>
      <OrderBand />
    </>
  );
}
