import type { Metadata } from "next";
import { PageHero, Container } from "@/components/page-hero";
import { LightboxGallery } from "@/components/lightbox-gallery";
import { OrderBand } from "@/components/order-band";
import { gallery } from "@/lib/site";

export const metadata: Metadata = {
  title: "Galéria",
  description: "Képek a Mátra Tüzép-Transz Kft. munkáiról, gépeiről és telephelyéről.",
};

export default function Page() {
  return (
    <>
      <PageHero
        title="Galéria"
        lead="Gépek, anyagok és munkák. Kattintson egy képre a nagyításhoz, a nyilakkal lapozhat."
        image="/images/foto/kotrogep-banya.jpg"
        alt="Kotrógép kanala zúzottkő-halmon"
        position="50% 55%"
      />
      <section className="py-16 sm:py-32">
        <Container>
          <LightboxGallery items={gallery} />
        </Container>
      </section>
      <OrderBand />
    </>
  );
}
