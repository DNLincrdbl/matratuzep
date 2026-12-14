import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function ServiceCard({
  href,
  title,
  text,
  image,
  alt,
  className = "",
  position = "50% 50%",
}: {
  href: string;
  title: string;
  text: string;
  image: string;
  alt: string;
  className?: string;
  position?: string;
}) {
  return (
    <Link
      href={href}
      className={`group relative isolate flex min-h-[340px] overflow-hidden rounded-[28px] bg-navy-900 ${className}`}
    >
      <Image
        src={image}
        alt={alt}
        fill
        sizes="(min-width: 1024px) 60vw, 100vw"
        className="-z-10 object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        style={{ objectPosition: position }}
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-navy-950/85 via-navy-950/25 to-transparent" />
      <span className="absolute right-4 top-4 flex size-12 items-center justify-center rounded-full bg-white text-navy-900 transition-colors duration-300 group-hover:bg-blue-500 group-hover:text-white">
        <ArrowUpRight className="size-5 transition-transform duration-300 group-hover:rotate-45" strokeWidth={1.75} aria-hidden="true" />
      </span>
      <div className="mt-auto p-6 sm:p-8">
        <h3 className="text-[clamp(1.9rem,3.2vw,2.75rem)] font-extrabold leading-none tracking-[-0.03em] text-white [font-variation-settings:'wdth'_84]">
          {title}
        </h3>
        <p className="mt-3 max-w-md text-[15px] leading-relaxed text-white/85">{text}</p>
      </div>
    </Link>
  );
}
