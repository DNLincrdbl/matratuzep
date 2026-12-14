import type { Metadata } from "next";
import { Mail, MapPin, Phone, Smartphone, User } from "lucide-react";
import { PageHero, Container, SectionHead } from "@/components/page-hero";
import { HoursSign } from "@/components/hours-table";
import { MapEmbed } from "@/components/map-embed";
import { QuoteForm } from "@/components/quote-form";
import { company } from "@/lib/site";

export const metadata: Metadata = {
  title: "Kapcsolat",
  description: `${company.name}, ${company.address.full}. Telefon: ${company.phone.display}, mobil: ${company.mobile.display}. Nyitvatartás és útvonal.`,
};

const rows = [
  { icon: Smartphone, label: "Mobil", value: company.mobile.display, href: company.mobile.href },
  { icon: Phone, label: "Telefon", value: company.phone.display, href: company.phone.href },
  { icon: Mail, label: "E-mail", value: company.email, href: `mailto:${company.email}` },
  { icon: MapPin, label: "Cím", value: company.address.full },
  { icon: User, label: "Ügyvezető", value: company.manager },
];

export default function Page() {
  return (
    <>
      <PageHero
        title="Kapcsolat"
        lead="Telefonos megrendeléseket nyitvatartási időben veszünk fel. Ha inkább írna, küldjön ajánlatkérést, és visszahívjuk."
        image="/images/foto/kekes-galyatetorol.jpg"
        alt="A Kékes Galyatetőről nézve"
        position="50% 60%"
      />
      <section className="py-16 sm:py-32">
        <Container>
          <div className="grid gap-4 lg:grid-cols-12">
            <div className="rounded-[28px] bg-navy-900 p-6 text-white sm:p-10 lg:col-span-8">
              <h2 className="text-2xl font-extrabold tracking-[-0.03em] [font-variation-settings:'wdth'_86] sm:text-3xl">MÁTRA TÜZÉP-TRANSZ Kft.</h2>
              <ul className="mt-8 divide-y divide-white/10">
                {rows.map(({ icon: Icon, label, value, href }) => (
                  <li key={label} className="grid grid-cols-[2.25rem_minmax(0,1fr)] items-center gap-x-2 py-3.5 sm:grid-cols-[2.5rem_9rem_minmax(0,1fr)] sm:py-4">
                    <Icon className="row-span-2 size-5 text-machine sm:row-span-1" strokeWidth={1.75} aria-hidden="true" />
                    <span className="text-sm text-blue-200 sm:text-[15px]">{label}</span>
                    {href ? (
                      <a href={href} className="break-words py-1 text-lg font-bold tabular-nums hover:text-blue-200">{value}</a>
                    ) : (
                      <span className="text-lg font-bold">{value}</span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
            <HoursSign className="lg:col-span-4 lg:self-start" />
          </div>
          <MapEmbed className="mt-4 min-h-[440px]" />
        </Container>
      </section>
      <section className="px-3 sm:px-5">
        <div className="rounded-[28px] bg-ice-100 py-14 sm:rounded-[36px] sm:py-28">
          <Container>
            <div className="grid gap-12 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <SectionHead className="!grid-cols-1" title="Ajánlatkérés" lead="Írja meg, mire van szüksége, mennyit és hová. Munkaidőben visszahívjuk az ajánlattal." />
              </div>
              <div className="lg:col-span-7">
                <QuoteForm />
              </div>
            </div>
          </Container>
        </div>
      </section>
    </>
  );
}
