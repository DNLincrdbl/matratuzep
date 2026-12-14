# Mátra Tüzép-Transz Kft. — matratuzep.hu

A matratuzep.hu megújított oldala. Next.js 16 (App Router, Cache Components), Tailwind CSS 4, TypeScript. Minden oldal statikusan prerenderelt.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build && npm start
```

## Felépítés

| Útvonal | Tartalom |
| --- | --- |
| `/` | Hero, kínálat, tűzifa-kalkulátor, brikett-folyamat, eszközpark, cégtörténet, kapcsolat |
| `/tuzelo` | Tűzifa és fabrikett, fafajták fűtőértéke, mértékegységek, tárolási tanácsok, kalkulátor |
| `/epitoanyagok` | Termékkörök és szakmai tanácsok |
| `/szorodo-anyag-szallitas` | Anyagok és szemcseméretek, mennyiségkalkulátor, rétegrendek |
| `/foldmunka` | Szolgáltatások, munkafolyamat, közműegyeztetés |
| `/eszkozpark` | A pályázatokból beszerzett gépek |
| `/galeria` | Képek nagyítóval |
| `/palyazat` | A négy támogatott projekt szövegesen és a tájékoztató táblák képeivel |
| `/kapcsolat` | Elérhetőség, nyitvatartás, térkép, ajánlatkérő űrlap |

A régi Joomla-címek (`/index.php/...`) 301-es átirányítással az új oldalakra mutatnak (`next.config.ts`).

Minden céges adat (cím, telefon, nyitvatartás, gépek, pályázatok) egy helyen van: `src/lib/site.ts`.

## Különlegességek

- **Betöltőképernyő**: a logó hegye vonalanként kirajzolódik, kitöltődik, előtűnik a felirat, majd a hegy beúszik a hero farakás mögé. Munkamenetenként csak egyszer fut, csökkentett mozgás beállításnál nem jelenik meg (`src/components/intro-loader.tsx`).
- **Vektoros logó**: a `matratuzep_logo.png`-ből vektorizálva (`src/lib/logo-paths.ts`), így élesen skálázódik, és animálható.
- **Mélységhatás a heróban**: a fotó, a logó hegye és a kivágott farakás-előtér három rétegben, így a hegy a rönkrakás mögül emelkedik ki.
- **Élő nyitvatartás**: budapesti idő szerint mutatja, hogy most nyitva vagy zárva vannak-e.
- **Kalkulátorok**: tűzifa- és fabrikettigény egy fűtési szezonra; szóródó anyag mennyisége m³-ben és tonnában.
- A Google Térkép csak kattintásra töltődik be (sütik és sebesség miatt).

## Ellenőrizendő tartalom az ügyféllel

A régi oldal aloldalain lorem ipsum helyőrző szöveg volt. Az új szövegek szakmailag pontos, általános tüzépi tudásra épülnek, de az alábbiakat egyeztetni kell:

- **Készlet**: a forgalmazott fafajták, építőanyag-termékkörök és a szóródó anyagok frakciói. Az oldal ezeket „jellemzően” fogalmazással és telefonos érdeklődésre utalva írja.
- **Földmunka**: a vállalt munkák köre, a „saját gépkezelők” állítás és a kiszolgált terület.
- **Szállítás**: a járművek típusa és a szállítási terület.
- **Ünnepnapi nyitvatartás**: a jelző csak a heti rendet ismeri.
- **Partnereink**: a régi oldalon csak „PARTNER 1–3” helyőrző volt, ezért kimaradt.
- **Széchenyi 2020 arculat**: ha a támogatási szerződés előírja, a hivatalos infoblokk-képet el kell helyezni a főoldalon.
- **Kalkulátorok**: tájékoztató becslések, a feltételezések a forrásfájlok fejlécében vannak.

## Képek

| Fájl | Forrás | Licenc |
| --- | --- | --- |
| `hero/farakas.jpg`, `hero/farakas-eloter.webp` | Wikimedia Commons: „Firewood for the winter (Unsplash)” | CC0 |
| `foto/havas-rakas.jpg` | Wikimedia Commons: „Ales Krivec 2014-11-26 (Unsplash Bb4C0IwSoW4)” | CC0 |
| `foto/kandallo-fa.jpg` | Wikimedia Commons: „Winter Warmer (Unsplash)” | CC0 |
| `foto/hasabfa.jpg` | Wikimedia Commons: „Firewood stacks (Unsplash)” | CC0 |
| `foto/nyirfa-hasab.jpg` | Wikimedia Commons: „Birch wood pile (Unsplash)” | CC0 |
| `foto/fatarolo-telen.jpg` | Wikimedia Commons: „Firewood shed in winter (Unsplash)” | CC0 |
| `foto/kekes-galyatetorol.jpg` | Wikimedia Commons: „View of Kékestető from Galyatető” (Szilas) | CC0 |
| `foto/tegla-raklapon.jpg` | Wikimedia Commons: „Кирпичи в ДЗБ” | CC0 |
| `foto/homlokrakodo.jpg`, `kotrogep-*.jpg`, `rakodogep.jpg` | A régi matratuzep.hu oldalról | ismeretlen, valószínűleg stockfotó |
| `palyazat/*.jpg`, `logo.png` | A régi matratuzep.hu oldalról | a cég saját anyaga |

A régi oldalról átvett munkagépfotók (CAT, JCB márkajelzéssel) nem a cég saját gépei. Érdemes őket a saját telepről, saját gépekről készült fotókra cserélni, különösen a galériában és az eszközparkban.
