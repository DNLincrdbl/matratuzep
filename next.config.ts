import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // A régi Joomla-oldal címei, hogy a meglévő keresőtalálatok és könyvjelzők működjenek
  async redirects() {
    const pages = [
      "epitoanyagok",
      "tuzelo",
      "szorodo-anyag-szallitas",
      "foldmunka",
      "eszkozpark",
      "galeria",
      "kapcsolat",
    ];
    return [
      { source: "/index.php", destination: "/", permanent: true },
      ...pages.map((p) => ({ source: `/index.php/${p}`, destination: `/${p}`, permanent: true })),
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
