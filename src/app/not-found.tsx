import { Container } from "@/components/page-hero";
import { DrawnMountain } from "@/components/drawn-mountain";
import { PillLink } from "@/components/pill-link";

export default function NotFound() {
  return (
    <section className="pb-12 pt-40">
      <Container>
        <DrawnMountain className="w-full max-w-2xl text-blue-500/60" strokeWidth={1.4} />
        <h1 className="mt-10 text-[clamp(2.5rem,6vw,5rem)] font-extrabold leading-[0.95] tracking-[-0.04em] text-navy-900 [font-variation-settings:'wdth'_82]">
          Ez az oldal nem található
        </h1>
        <p className="mt-5 max-w-lg text-[17px] leading-relaxed text-ink-2">
          Lehet, hogy elírás van a címben, vagy a régi weboldal egy már nem létező lapjára mutat a
          hivatkozás. A főoldalról mindent elér.
        </p>
        <div className="mt-8">
          <PillLink href="/">Vissza a főoldalra</PillLink>
        </div>
      </Container>
    </section>
  );
}
