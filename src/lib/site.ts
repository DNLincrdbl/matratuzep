// Minden tényadat a régi matratuzep.hu oldalról és a pályázati táblákról származik.

export const company = {
  name: "Mátra Tüzép-Transz Kft.",
  legalName:
    "MÁTRA TÜZÉP-TRANSZ Kereskedelmi és Szolgáltató Korlátolt Felelősségű Társaság",
  manager: "Czeglédi Balázs",
  founded: "2003. május 21.",
  address: {
    zip: "3078",
    city: "Bátonyterenye",
    street: "Rákóczi 3.",
    full: "3078 Bátonyterenye, Rákóczi 3.",
  },
  phone: { display: "+36 32 350 576", href: "tel:+3632350576" },
  mobile: { display: "+36 30 323 54 82", href: "tel:+36303235482" },
  email: "matratuzep@gmail.com",
  mapsQuery: "Bátonyterenye, Rákóczi út 3., 3078",
} as const;

export const mapsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  company.mapsQuery,
)}`;
export const mapsEmbed = `https://www.google.com/maps?q=${encodeURIComponent(
  company.mapsQuery,
)}&output=embed`;

export type Day = {
  label: string;
  short: string;
  /** percek éjfél óta; null = zárva */
  open: number | null;
  close: number | null;
};

const t = (h: number, m = 0) => h * 60 + m;

// index 0 = vasárnap (Date.getDay szerint)
export const hours: Day[] = [
  { label: "vasárnap", short: "V", open: null, close: null },
  { label: "hétfő", short: "H", open: t(7, 30), close: t(15, 30) },
  { label: "kedd", short: "K", open: t(7, 30), close: t(15, 30) },
  { label: "szerda", short: "Sze", open: t(7, 30), close: t(15, 30) },
  { label: "csütörtök", short: "Cs", open: t(7, 30), close: t(15, 30) },
  { label: "péntek", short: "P", open: t(7, 30), close: t(15, 30) },
  { label: "szombat", short: "Szo", open: t(7, 30), close: t(11, 30) },
];

export const fmt = (mins: number) =>
  `${String(Math.floor(mins / 60)).padStart(2, "0")}:${String(mins % 60).padStart(2, "0")}`;

/** Hétfőtől kezdődő sorrend a megjelenítéshez */
export const weekOrder = [1, 2, 3, 4, 5, 6, 0];

export const nav = [
  { href: "/tuzelo", label: "Tüzelő" },
  { href: "/epitoanyagok", label: "Építőanyagok" },
  { href: "/szorodo-anyag-szallitas", label: "Szóródó anyag" },
  { href: "/foldmunka", label: "Földmunka" },
  { href: "/eszkozpark", label: "Eszközpark" },
  { href: "/galeria", label: "Galéria" },
  { href: "/palyazat", label: "Pályázat" },
  { href: "/kapcsolat", label: "Kapcsolat" },
] as const;

export const machines = [
  {
    name: "Volvo L120H",
    kind: "Homlokrakodó",
    since: "2018",
    note: "Rakodás a telepen és szóródó anyag mozgatása, bérelt gép és alvállalkozó nélkül.",
  },
  {
    name: "Loglift 105 ZT",
    kind: "Rönkrakodó daru",
    since: "2018",
    note: "Rönkfa le- és felrakodása, a tűzifa-feldolgozás első lépése.",
  },
  {
    name: "GSRS-2018 (2 db)",
    kind: "Hidraulikus fabrikettáló prés",
    since: "2018",
    note: "A fűrészporból és faapríték-maradékból saját fabrikett készül.",
  },
  {
    name: "Tire Tech Q100",
    kind: "Gyártósor",
    since: "2017",
    note: "Nagyobb hozzáadott értékű termékek gyártása a bátonyterenyei, kisterenyei telephelyen.",
  },
] as const;

export const grants = [
  {
    id: "szechenyi-2023",
    year: "2023",
    title: "Működési költségek, üzemanyagok és készletbeszerzés",
    program: "Széchenyi 2020 — visszatérítendő hitel",
    amount: "25 millió Ft",
    amountLabel: "Visszatérítendő hitel összege",
    rate: null,
    finished: null,
    image: "/images/palyazat/2023-tabla.jpg",
    imageW: 700,
    imageH: 488,
    summary: null,
  },
  {
    id: "GINOP-1.2.2-16-2017-01731",
    year: "2018",
    title: "Kapacitásbővítő beruházás a Mátra Tüzép-Transz Kft.-nél",
    program: "GINOP-1.2.2-16-2017-01731",
    amount: "39 939 800 Ft",
    amountLabel: "Vissza nem térítendő támogatás",
    rate: "50%",
    finished: "2018. 09. 29.",
    image: "/images/palyazat/ginop-1-2-2-16.jpg",
    imageW: 1000,
    imageH: 1288,
    summary:
      "A beruházás keretében két GSRS-2018 típusú hidraulikus fabrikettáló présgép és egy Loglift 105 ZT típusú rönkrakodó daru került üzembe. Az új gépekkel 5–10%-kal csökkennek a kiadások, mert nem kell alvállalkozót bevonni a munkafolyamatokba, és a megnövekedett megrendelői igényeknek megfelelő szolgáltatást tudunk biztosítani. A projekt pénzügyileg 100%-ban teljesült.",
  },
  {
    id: "GINOP-1.2.3-8-3-4-16-2017-01301",
    year: "2018",
    title: "Kapacitásbővítés a Mátra TüzépTransz Kft. telephelyén",
    program: "GINOP-1.2.3-8-3-4-16-2017-01301",
    amount: "18 067 995 Ft",
    amountLabel: "Vissza nem térítendő támogatás",
    rate: "30%",
    finished: "2018. 04. 20.",
    image: "/images/palyazat/ginop-1-2-3.jpg",
    imageW: 1000,
    imageH: 1341,
    summary:
      "A beruházás keretében egy VOLVO L120H típusú homlokrakodó gép került üzembe. A munkagép 5–10%-kal csökkenti a kiadásokat, mert nem kell alvállalkozót bevonni és gépet bérelni. A munkafolyamatok optimalizálása után 5–10%-os árbevétel-növekedéssel számolunk. A projekt pénzügyileg 100%-ban teljesült.",
  },
  {
    id: "GINOP-1.2.2-15-2015-01432",
    year: "2017",
    title: "Kapacitás bővítés a Mátra Tüzép-Transz Kft.-nél",
    program: "GINOP-1.2.2-15-2015-01432",
    amount: "38 174 500 Ft",
    amountLabel: "Támogatás összege",
    rate: "70%",
    finished: "2017. 08. 15.",
    image: "/images/palyazat/ginop-1-2-2-15.jpg",
    imageW: 1000,
    imageH: 1318,
    summary:
      "A beruházás keretében egy Tire Tech Q100 gyártó gépsor került üzembe. Ennek eredményeként új típusú termékeket tudunk gyártani a bátonyterenyei, kisterenyei telephelyen, és nagyobb hozzáadott értékű, bonyolultabb termékeket tudunk előállítani. A projekt pénzügyileg 100%-ban teljesült.",
  },
] as const;

export const timeline = [
  { date: "2003", text: "Megalakul a Mátra Tüzép-Transz Kft. a bátonyterenyei tüzéptelep továbbműködtetésére." },
  { date: "2017", text: "Üzembe áll a Tire Tech Q100 gyártósor." },
  { date: "2018 tavasz", text: "Saját Volvo L120H homlokrakodó, bérgép nélkül." },
  { date: "2018 ősz", text: "Két fabrikettáló prés és Loglift rönkrakodó daru: saját brikettgyártás." },
  { date: "2023", text: "Széchenyi-hitel a készletbeszerzés és az üzemanyag-költségek fedezésére." },
] as const;

export const gallery = [
  { src: "/images/foto/kotrogep-banya.jpg", w: 1200, h: 500, alt: "Kotrógép kanala a zúzottkő-halmon, alkonyatkor" },
  { src: "/images/foto/homlokrakodo.jpg", w: 1200, h: 500, alt: "Homlokrakodó földmunka közben" },
  { src: "/images/foto/kotrogep-meres.jpg", w: 1200, h: 500, alt: "Lánctalpas kotrógép és GPS-es terepfelmérés" },
  { src: "/images/foto/kotrogep-mezo.jpg", w: 1200, h: 500, alt: "Kotrógép árokásás közben, mezőn" },
  { src: "/images/foto/rakodogep.jpg", w: 500, h: 298, alt: "Kombinált rakodógép zúzottkövet borít" },
  { src: "/images/palyazat/2023-tabla.jpg", w: 700, h: 488, alt: "Széchenyi 2020 tájékoztató tábla a telephelyen" },
] as const;
