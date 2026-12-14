import type { MetadataRoute } from "next";
import { nav } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://matratuzep.hu";
  return [
    { url: base, changeFrequency: "monthly", priority: 1 },
    ...nav.map((n) => ({ url: `${base}${n.href}`, changeFrequency: "monthly" as const, priority: 0.8 })),
  ];
}
