import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { DrawnMountain } from "./drawn-mountain";

/** Aloldali fejléc: lekerekített fotókeret, a cím a sötét alsó részen */
export function PageHero({
  title,
  lead,
  image,
  alt,
  position = "50% 50%",
}: {
  title: string;
  lead: string;
  image: string;
  alt: string;
  position?: string;
}) {
  return (
    <section className="px-3 pb-3 pt-[72px] sm:px-5 sm:pb-5 sm:pt-[92px]">
      <div className="relative flex min-h-[520px] overflow-hidden rounded-[28px] bg-navy-900 sm:min-h-[600px] sm:rounded-[36px] lg:h-[72svh]">
        <Image src={image} alt={alt} fill priority sizes="100vw" className="object-cover" style={{ objectPosition: position }} />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/35 to-navy-950/10" />
        <DrawnMountain className="absolute -right-[8%] top-[18%] w-[70%] text-white/35 sm:w-[52%]" strokeWidth={1.4} />
        <div className="relative mt-auto w-full px-5 pb-8 pt-20 sm:px-10 sm:pb-12 lg:px-14">
          <nav aria-label="Morzsamenü" className="hero-in mb-5 flex items-center gap-1.5 text-sm text-white/75">
            <Link href="/" className="-my-3 py-3 hover:text-white">Főoldal</Link>
            <ChevronRight className="size-4" strokeWidth={1.75} aria-hidden="true" />
            <span aria-current="page" className="font-semibold text-white">{title}</span>
          </nav>
          <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] lg:items-end">
            <h1 className="hero-in text-[clamp(2.75rem,8vw,7.5rem)] font-extrabold uppercase leading-[0.98] tracking-[-0.04em] text-white [font-variation-settings:'wdth'_82]">
              {title}
            </h1>
            <p className="hero-in max-w-md text-[17px] leading-relaxed text-white/85 lg:pb-3" style={{ animationDelay: "80ms" }}>
              {lead}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Szekciócím: nagy, vastag, bal oldalra igazítva, opcionális bevezetővel */
export function SectionHead({
  title,
  lead,
  tone = "light",
  className = "",
}: {
  title: React.ReactNode;
  lead?: React.ReactNode;
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <div className={`grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] lg:items-end ${className}`}>
      <h2
        className={`text-[clamp(2.1rem,4.6vw,4rem)] font-extrabold leading-[0.95] tracking-[-0.035em] [font-variation-settings:'wdth'_84] ${
          tone === "dark" ? "text-white" : "text-navy-900"
        }`}
      >
        {title}
      </h2>
      {lead && (
        <p className={`text-[17px] leading-relaxed ${tone === "dark" ? "text-blue-200" : "text-ink-2"}`}>{lead}</p>
      )}
    </div>
  );
}

export function Container({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10 ${className}`}>{children}</div>;
}
