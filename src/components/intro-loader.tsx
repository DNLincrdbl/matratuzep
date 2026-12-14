"use client";

import { useEffect, useRef } from "react";
import { LOGO_MOUNTAIN, LOGO_TEXT } from "@/lib/logo-paths";
import { MOUNTAIN_VIEWBOX } from "./logo";
import { InlineScript } from "./inline-script";

const KEY = "mt-intro";
const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

/**
 * Betöltőképernyő: a logó hegye vonalanként kirajzolódik, kitöltődik,
 * előtűnik a felirat, majd a hegy beúszik a hero farakás mögé.
 * Munkamenetenként egyszer fut; csökkentett mozgásnál és JS nélkül nem blokkol.
 */
export function IntroLoader() {
  const root = useRef<HTMLDivElement>(null);
  const mountain = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const el = root.current;
    const html = document.documentElement;
    if (!el || html.classList.contains("intro-seen")) {
      html.classList.add("intro-done");
      return;
    }
    document.body.style.overflow = "hidden";
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

    const finish = () => {
      html.classList.add("intro-done");
      document.body.style.overflow = "";
      el.style.display = "none";
      try {
        sessionStorage.setItem(KEY, "1");
      } catch {}
    };

    if (reduce) {
      finish();
      return;
    }

    const start = performance.now();
    let cancelled = false;
    const exit = async () => {
      if (cancelled) return;
      // a képek betöltésére legfeljebb ~1 mp-et várunk a rajz után
      const img = document.querySelector<HTMLImageElement>("[data-hero-image]");
      if (img && !img.complete) {
        await Promise.race([
          new Promise((r) => img.addEventListener("load", r, { once: true })),
          new Promise((r) => setTimeout(r, 1000)),
        ]);
      }
      if (cancelled) return;
      const from = mountain.current!.getBoundingClientRect();
      const target = document.querySelector<SVGSVGElement>("[data-hero-mountain]");
      const anims: Animation[] = [];
      el.classList.add("is-leaving");
      html.classList.add("intro-leaving");
      if (target && from.width > 0) {
        const to = target.getBoundingClientRect();
        const dx = to.left + to.width / 2 - (from.left + from.width / 2);
        const dy = to.top + to.height / 2 - (from.top + from.height / 2);
        const s = to.width / from.width;
        anims.push(
          mountain.current!.animate(
            [
              { transform: "none" },
              { transform: `translate(${dx}px, ${dy}px) scale(${s})`, opacity: 0 },
            ],
            { duration: 1100, easing: EASE, fill: "forwards" },
          ),
        );
      }
      anims.push(
        el.animate([{ backgroundColor: "rgba(0,31,66,1)" }, { backgroundColor: "rgba(0,31,66,0)" }], {
          duration: 900,
          delay: 150,
          easing: EASE,
          fill: "forwards",
        }),
      );
      await Promise.all(anims.map((a) => a.finished));
      if (!cancelled) finish();
    };

    const wait = Math.max(0, 2100 - (performance.now() - start));
    const t = setTimeout(exit, wait);
    return () => {
      cancelled = true;
      clearTimeout(t);
      document.body.style.overflow = "";
    };
  }, []);

  return (
    <>
      <InlineScript
        html={`try{if(sessionStorage.getItem("${KEY}")||matchMedia("(prefers-reduced-motion: reduce)").matches)document.documentElement.classList.add("intro-seen")}catch(e){}`}
      />
      <div ref={root} className="intro" aria-hidden="true">
        <div className="intro-stage">
          <svg ref={mountain} viewBox={MOUNTAIN_VIEWBOX} className="intro-mountain">
            <defs>
              <linearGradient id="intro-g" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#7cc6ee" />
                <stop offset="1" stopColor="#0072bc" />
              </linearGradient>
            </defs>
            <path className="intro-fill" d={LOGO_MOUNTAIN} fill="url(#intro-g)" fillRule="evenodd" />
            <path
              className="intro-stroke"
              d={LOGO_MOUNTAIN}
              pathLength={1}
              fill="none"
              stroke="#ffffff"
              strokeWidth={1.2}
            />
          </svg>
          <svg viewBox="0 132 800 82" className="intro-text">
            <path d={LOGO_TEXT} fill="#ffffff" fillRule="evenodd" />
          </svg>
        </div>
      </div>
    </>
  );
}
