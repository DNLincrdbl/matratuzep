"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, Phone, X } from "lucide-react";
import { company, nav } from "@/lib/site";
import { Logo } from "./logo";
import { OpenBadge } from "./open-badge";

const pill =
  "bg-white/95 backdrop-blur-md ring-1 ring-navy-900/6 transition-shadow duration-300";

export function Header() {
  const pathname = usePathname();
  // A menü ahhoz az útvonalhoz tartozik, ahol megnyitották: navigáláskor magától bezárul
  const [openAt, setOpenAt] = useState<string | null>(null);
  const open = openAt === pathname;
  const setOpen = (v: boolean | ((o: boolean) => boolean)) =>
    setOpenAt((typeof v === "function" ? v(open) : v) ? pathname : null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpenAt(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const shadow = scrolled ? "shadow-[0_8px_24px_-12px_rgba(0,31,66,0.35)]" : "";

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-5">
      <div className="mx-auto flex max-w-[1500px] items-center gap-3 sm:px-3">
        <Link
          href="/"
          aria-label={`${company.name} — főoldal`}
          className={`pointer-events-auto flex h-12 items-center rounded-full px-5 sm:h-14 sm:px-6 ${pill} ${shadow}`}
        >
          <Logo className="h-7 w-auto sm:h-8" />
        </Link>

        <nav aria-label="Fő navigáció" className="mx-auto hidden xl:block">
          <ul className={`pointer-events-auto flex items-center gap-0.5 rounded-full p-1.5 ${pill} ${shadow}`}>
            {nav.map((item) => {
              const active = pathname === item.href;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`flex h-11 items-center rounded-full px-4 text-[15px] font-semibold transition-colors ${
                      active
                        ? "bg-blue-500 text-white"
                        : "text-navy-900/80 hover:bg-ice-100 hover:text-navy-900"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <a
          href={company.mobile.href}
          className={`group pointer-events-auto ml-auto hidden h-14 items-center gap-3 rounded-full py-1.5 pl-6 pr-1.5 text-[15px] font-bold text-navy-900 md:flex xl:ml-0 ${pill} ${shadow}`}
        >
          <span className="leading-tight">
            <span className="block text-xs font-normal text-ink-3">Rendelés telefonon</span>
            <span className="tabular-nums">{company.mobile.display}</span>
          </span>
          <span className="flex size-11 items-center justify-center rounded-full bg-navy-900 text-white transition-colors group-hover:bg-blue-500">
            <Phone className="size-[18px]" strokeWidth={1.75} aria-hidden="true" />
          </span>
        </a>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobil-menu"
          className={`pointer-events-auto ml-auto flex size-12 items-center justify-center rounded-full text-navy-900 sm:size-14 md:ml-0 xl:hidden ${pill} ${shadow}`}
        >
          {open ? <X className="size-6" strokeWidth={1.75} /> : <Menu className="size-6" strokeWidth={1.75} />}
          <span className="sr-only">{open ? "Menü bezárása" : "Menü megnyitása"}</span>
        </button>
      </div>

      <div
        id="mobil-menu"
        hidden={!open}
        className="on-dark pointer-events-auto fixed inset-x-3 bottom-[76px] top-[72px] overflow-y-auto rounded-[28px] bg-navy-900 text-white sm:inset-x-5 sm:top-[92px] md:bottom-5 xl:hidden"
      >
        <nav aria-label="Mobil navigáció" className="px-6 pb-8 pt-4 sm:px-8">
          <ul>
            {nav.map((item) => (
              <li key={item.href} className="border-b border-white/10">
                <Link
                  href={item.href}
                  aria-current={pathname === item.href ? "page" : undefined}
                  className={`flex items-center justify-between py-4 text-3xl font-extrabold tracking-tight sm:text-4xl ${
                    pathname === item.href ? "text-machine" : "text-white"
                  }`}
                >
                  {item.label}
                  <ArrowUpRight className="size-6 text-blue-200" strokeWidth={1.5} aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-8 space-y-2">
            <OpenBadge tone="dark" />
            <p className="text-sm text-blue-200">{company.address.full}</p>
          </div>
        </nav>
      </div>
    </header>
  );
}
