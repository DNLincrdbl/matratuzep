import Image from "next/image";
import { Hero } from "@/components/hero";
import { Container, SectionHead } from "@/components/page-hero";
import { ServiceCard } from "@/components/service-card";
import { FirewoodCalculator } from "@/components/firewood-calculator";
import { OrderBand } from "@/components/order-band";
import { HoursSign } from "@/components/hours-table";
import { MapEmbed } from "@/components/map-embed";
import { PillLink } from "@/components/pill-link";
import { company, machines, timeline } from "@/lib/site";

const steps = [
  {
    title: "Rönk érkezik",
    text: "A rönkfát Loglift 105 ZT daruval rakodjuk le és mozgatjuk a telepen.",
  },
  {
    title: "Darabolás, hasítás",
    text: "Kályhába és kazánba illő hosszra vágjuk, majd hasítjuk. Így készül a tűzifa.",
  },
  {
    title: "Semmi nem vész el",
    text: "A darabolásnál keletkező fűrészport és aprítékot összegyűjtjük és szárítjuk.",
  },
  {
    title: "Préselés",
    text: "Két hidraulikus présünk nagy nyomással, ragasztó nélkül sajtolja brikettre. A fa saját ligninje köti össze.",
  },
];

export default function Home() {
  return (
    <>
      <Hero />

      {/* Kínálat */}
      <section className="py-16 sm:py-32">
        <Container>
          <SectionHead
            title={<>Egy telepen minden, ami a házhoz és a kályhához kell</>}
            lead="A tüzelőtől a sóderig, a falazóanyagtól a földmunkáig. Ami nálunk van, azt házhoz is visszük, saját gépekkel és saját emberekkel."
          />
          <div className="mt-10 sm:mt-14 grid gap-3 sm:gap-4 lg:grid-cols-12">
            <ServiceCard
              className="lg:col-span-7 lg:min-h-[560px]"
              href="/tuzelo"
              title="Tüzelő"
              text="Hasított tűzifa és saját présünkből származó fabrikett, a fűtési szezonra időben."
              image="/images/foto/havas-rakas.jpg"
              alt="Havas rönkrakás fenyőerdő szélén"
            />
            <ServiceCard
              className="lg:col-span-5 lg:min-h-[560px]"
              href="/epitoanyagok"
              title="Építőanyagok"
              text="Falazóanyag, kötőanyag és adalékanyag építkezéshez és felújításhoz."
              image="/images/foto/tegla-raklapon.jpg"
              alt="Raklapra rakott tégla egy épülő házban"
              position="30% 50%"
            />
            <ServiceCard
              className="lg:col-span-5"
              href="/szorodo-anyag-szallitas"
              title="Szóródó anyag"
              text="Homok, sóder, zúzottkő és termőföld házhoz szállítva."
              image="/images/foto/rakodogep.jpg"
              alt="Rakodógép zúzottkövet borít"
            />
            <ServiceCard
              className="lg:col-span-7"
              href="/foldmunka"
              title="Földmunka"
              text="Alapásás, tereprendezés, árokásás és a kitermelt föld elszállítása."
              image="/images/foto/kotrogep-mezo.jpg"
              alt="Kotrógép árokásás közben"
            />
          </div>
        </Container>
      </section>

      {/* Kalkulátor */}
      <section id="kalkulator" className="scroll-mt-28 bg-ice-100 py-16 sm:py-32">
        <Container>
          <SectionHead
            title="Mennyi tűzifa kell egy télre?"
            lead="Állítsa be a ház adatait, és megmutatjuk, nagyjából mekkora rakásra lesz szüksége. Egy kocka egy erdei köbméter."
          />
          <div className="mt-10 sm:mt-14">
            <FirewoodCalculator />
          </div>
        </Container>
      </section>

      {/* Brikett-folyamat */}
      <section className="py-16 sm:py-32">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="lg:sticky lg:top-32">
                <h2 className="text-[clamp(2.1rem,4.6vw,4rem)] font-extrabold leading-[0.95] tracking-[-0.035em] text-navy-900 [font-variation-settings:'wdth'_84]">
                  A rönktől a brikettig, egy udvarban
                </h2>
                <p className="mt-6 max-w-md text-[17px] leading-relaxed text-ink-2">
                  2018 óta a faanyag teljes útja nálunk történik. Amit máshol hulladékként
                  elszállítanak, abból nálunk tüzelő lesz.
                </p>
                <div className="relative mt-10 aspect-[4/3] overflow-hidden rounded-[28px]">
                  <Image
                    src="/images/foto/nyirfa-hasab.jpg"
                    alt="Közelkép hasított nyírfa hasábokról"
                    fill
                    sizes="(min-width: 1024px) 40vw, 100vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
            <ol className="lg:col-span-6 lg:col-start-7">
              {steps.map((s, i) => (
                <li key={s.title} className="grid grid-cols-[4.5rem_1fr] gap-4 border-t border-navy-900/10 py-8 first:border-t-0 first:pt-0 sm:grid-cols-[6rem_1fr] sm:py-10">
                  <span className="text-5xl font-extrabold leading-none tracking-[-0.04em] text-blue-500 tabular-nums [font-variation-settings:'wdth'_80] sm:text-6xl">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="text-2xl font-bold tracking-tight text-navy-900">{s.title}</h3>
                    <p className="mt-2 text-[17px] leading-relaxed text-ink-2">{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </section>

      {/* Eszközpark */}
      <section className="px-3 sm:px-5">
        <div className="on-dark rounded-[28px] bg-navy-900 py-14 sm:rounded-[36px] sm:py-28">
          <Container>
            <SectionHead
              tone="dark"
              title="Saját gépek, bérgép és alvállalkozó nélkül"
              lead="Uniós és hazai támogatásból bővített géppark. Ezért tudunk gyorsan és kiszámítható áron szállítani."
            />
            <ul className="mt-10 sm:mt-14 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {machines.map((m) => (
                <li key={m.name} className="flex flex-col rounded-[24px] bg-white/[0.06] p-6 ring-1 ring-white/10">
                  <p className="text-sm font-semibold text-machine">{m.kind}</p>
                  <h3 className="mt-2 text-2xl font-extrabold tracking-tight text-white">{m.name}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-blue-200">{m.note}</p>
                  <p className="mt-auto pt-6 text-sm tabular-nums text-blue-200/70">Üzemben {m.since} óta</p>
                </li>
              ))}
            </ul>
            <div className="mt-10">
              <PillLink href="/eszkozpark" variant="light">Eszközpark</PillLink>
            </div>
          </Container>
        </div>
      </section>

      {/* Rólunk + idővonal */}
      <section className="py-16 sm:py-32">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[28px] lg:col-span-5">
              <Image
                src="/images/foto/kekes-galyatetorol.jpg"
                alt="A Kékes Galyatetőről nézve, őszi erdővel"
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover object-[40%_50%]"
              />
            </div>
            <div className="lg:col-span-6 lg:col-start-7">
              <h2 className="text-[clamp(2.1rem,4.6vw,4rem)] font-extrabold leading-[0.95] tracking-[-0.035em] text-navy-900 [font-variation-settings:'wdth'_84]">
                Bátonyterenyei tüzép, 2003 óta
              </h2>
              <p className="mt-6 text-[17px] leading-relaxed text-ink-2">
                A Mátra Tüzép-Transz Kft. 2003. május 21-én alakult a bátonyterenyei tüzéptelep
                továbbműködtetésére. Fő tevékenységünk ma is a fa- és építőanyag-kereskedelem.
                Az évek során a telep feldolgozóüzemmé nőtt, ahol a tűzifát és a fabrikettet
                magunk állítjuk elő.
              </p>
              <ol className="mt-10 border-l-2 border-blue-500/20">
                {timeline.map((t) => (
                  <li key={t.date} className="relative pb-7 pl-7 last:pb-0">
                    <span className="absolute -left-[7px] top-1.5 size-3 rounded-full bg-blue-500 ring-4 ring-white" />
                    <p className="text-sm font-bold tabular-nums text-blue-500">{t.date}</p>
                    <p className="mt-1 text-[17px] leading-relaxed text-navy-900">{t.text}</p>
                  </li>
                ))}
              </ol>
              <p className="mt-10 text-[15px] text-ink-3">Ügyvezető: {company.manager}</p>
            </div>
          </div>
        </Container>
      </section>

      <OrderBand />

      {/* Kapcsolat */}
      <section className="py-16 sm:py-32">
        <Container>
          <SectionHead title="Itt talál minket" lead={`${company.address.full} Személyesen nyitvatartási időben, telefonon is ekkor rendelhet.`} />
          <div className="mt-10 sm:mt-14 grid gap-4 lg:grid-cols-12">
            <HoursSign className="lg:col-span-4 lg:self-start" />
            <MapEmbed className="min-h-[420px] lg:col-span-8" />
          </div>
        </Container>
      </section>
    </>
  );
}
