"use client";

import { useEffect, useRef } from "react";
import { LOGO_MOUNTAIN } from "@/lib/logo-paths";
import { MOUNTAIN_VIEWBOX } from "./logo";

/** A logó hegye körvonalként, ami kirajzolódik, amikor a képernyőre ér */
export function DrawnMountain({
  className = "",
  stroke = "currentColor",
  strokeWidth = 1.2,
}: {
  className?: string;
  stroke?: string;
  strokeWidth?: number;
}) {
  const ref = useRef<SVGSVGElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          el.classList.add("is-visible");
          io.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <svg ref={ref} viewBox={MOUNTAIN_VIEWBOX} className={`draw-ridge ${className}`} aria-hidden="true">
      <path
        d={LOGO_MOUNTAIN}
        pathLength={1}
        fill="none"
        stroke={stroke}
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
      />
    </svg>
  );
}
