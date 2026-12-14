import { useId } from "react";
import { LOGO_MOUNTAIN, LOGO_TEXT } from "@/lib/logo-paths";

/** A hegyrész befoglaló doboza a logó 800×212-es koordinátáiban */
export const MOUNTAIN_VIEWBOX = "18 2 766 150";

type Tone = "brand" | "white";

/** Vektoros logó — élesen skálázódik, színezhető */
export function Logo({
  className = "",
  tone = "brand",
  title = "Mátra Tüzép-Transz Kft.",
}: {
  className?: string;
  tone?: Tone;
  title?: string;
}) {
  const id = useId();
  const g = `lg-${id}`;
  return (
    <svg viewBox="0 0 800 212" className={className} role="img" aria-label={title}>
      <defs>
        <linearGradient id={g} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={tone === "white" ? "#ffffff" : "#4fb3e6"} />
          <stop offset="1" stopColor={tone === "white" ? "#b9d6ec" : "#0062a6"} />
        </linearGradient>
      </defs>
      <path d={LOGO_MOUNTAIN} fill={`url(#${g})`} fillRule="evenodd" />
      <path d={LOGO_TEXT} fill={tone === "white" ? "#ffffff" : "#0a4f86"} fillRule="evenodd" />
    </svg>
  );
}

/** Csak a hegy — betöltőhöz, herohoz, szekcióhatárokhoz */
export function MountainMark({
  className = "",
  fill = "currentColor",
  ...rest
}: React.SVGProps<SVGSVGElement> & { fill?: string }) {
  return (
    <svg viewBox={MOUNTAIN_VIEWBOX} className={className} aria-hidden="true" {...rest}>
      <path d={LOGO_MOUNTAIN} fill={fill} fillRule="evenodd" />
    </svg>
  );
}
