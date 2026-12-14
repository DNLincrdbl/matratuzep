import type { Metadata, Viewport } from "next";
import { Open_Sans } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { MobileCallBar } from "@/components/mobile-call-bar";
import { IntroLoader } from "@/components/intro-loader";
import { company, hours } from "@/lib/site";

const openSans = Open_Sans({
  variable: "--font-open-sans",
  subsets: ["latin", "latin-ext"],
  axes: ["wdth"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://matratuzep.hu"),
  title: {
    default: "Mátra Tüzép-Transz Kft. — tüzelő és építőanyag Bátonyterenyén",
    template: "%s | Mátra Tüzép-Transz Kft.",
  },
  description:
    "Tűzifa, fabrikett, építőanyag, sóder és homok szállítása, földmunka saját gépekkel. Tüzéptelep Bátonyterenyén 2003 óta. Telefonos rendelés: +36 30 323 54 82.",
  openGraph: {
    type: "website",
    locale: "hu_HU",
    siteName: company.name,
    images: [{ url: "/images/foto/kotrogep-banya.jpg", width: 1200, height: 500 }],
  },
  icons: { icon: "/icon.svg" },
};

export const viewport: Viewport = {
  themeColor: "#001f42",
};

const hhmm = (m: number) =>
  `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  name: company.name,
  legalName: company.legalName,
  foundingDate: "2003-05-21",
  telephone: [company.phone.display, company.mobile.display],
  email: company.email,
  url: "https://matratuzep.hu",
  logo: "https://matratuzep.hu/images/logo.png",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Rákóczi út 3.",
    addressLocality: company.address.city,
    postalCode: company.address.zip,
    addressCountry: "HU",
  },
  openingHoursSpecification: hours
    .map((d, i) =>
      d.open === null || d.close === null
        ? null
        : {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: `https://schema.org/${
              ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"][i]
            }`,
            opens: hhmm(d.open),
            closes: hhmm(d.close),
          },
    )
    .filter(Boolean),
  areaServed: "Nógrád megye",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="hu" className={`${openSans.variable} h-full`} suppressHydrationWarning>
      <body className="flex min-h-full flex-col pb-16 md:pb-0">
        <a
          href="#tartalom"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-ink focus:shadow-lg"
        >
          Ugrás a tartalomra
        </a>
        <IntroLoader />
        <Header />
        <main id="tartalom" className="flex-1">
          {children}
        </main>
        <Footer />
        <MobileCallBar />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
