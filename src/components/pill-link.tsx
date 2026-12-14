import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

type Variant = "dark" | "light" | "machine";

const styles: Record<Variant, { wrap: string; dot: string }> = {
  dark: { wrap: "bg-navy-900 text-white hover:bg-navy-800", dot: "bg-white text-navy-900" },
  light: { wrap: "bg-white text-navy-900 ring-1 ring-navy-900/10 hover:bg-ice-100", dot: "bg-blue-500 text-white" },
  machine: { wrap: "bg-machine text-navy-900 hover:bg-[#ffe03a]", dot: "bg-navy-900 text-white" },
};

/** Pill gomb kerek nyíl-ikonnal (a referencia CTA-mintája) */
export function PillLink({
  href,
  children,
  variant = "dark",
  icon: Icon = ArrowUpRight,
  external = false,
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  icon?: React.ComponentType<{ className?: string; strokeWidth?: number; "aria-hidden"?: boolean }>;
  external?: boolean;
  className?: string;
}) {
  const s = styles[variant];
  const inner = (
    <>
      <span className="pl-5 pr-1 sm:pl-6">{children}</span>
      <span
        className={`flex size-11 shrink-0 items-center justify-center rounded-full transition-transform duration-300 ease-out group-hover:rotate-45 ${s.dot}`}
      >
        <Icon className="size-[18px]" strokeWidth={1.75} aria-hidden />
      </span>
    </>
  );
  const cls = `group inline-flex h-14 items-center gap-3 rounded-full p-1.5 text-[15px] font-bold transition-colors ${s.wrap} ${className}`;
  if (external || href.startsWith("tel:") || href.startsWith("mailto:") || href.startsWith("http")) {
    return (
      <a href={href} className={cls} {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
        {inner}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  );
}
