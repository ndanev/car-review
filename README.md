# CarVault — MVP

Nuxt 3 + TypeScript + Tailwind sajt za objedinjen, strukturiran pregled iskustava vlasnika automobila.
Bez backenda, bez baze podataka, bez API poziva — sav sadržaj se učitava iz lokalnih JSON fajlova u `/data`.

## Pokretanje

```bash
npm install
npm run dev
```

Sajt će biti dostupan na `http://localhost:3000`.

Za produkcioni build:

```bash
npm run build
npm run preview
```

## Struktura

```
/data
  brands.json              # lista marki
  renault/
    kadjar-2018.json
    megane-2019.json
  volkswagen/
    golf-7.json

/types/car.ts               # TypeScript modeli (Car, Brand, Engine, Kvar, FaqItem, Izvor)
/composables/
  useCarsData.ts             # centralni data-access layer — sve stranice čitaju odavde
  useCarSearch.ts             # fuzzy pretraga (Fuse.js)

/components                  # reusable UI: CarCard, GaugeChart, FaqAccordion, SourcesList, itd.
/pages
  index.vue                  # početna
  cars/index.vue              # katalog svih automobila
  cars/[brand]/[model].vue    # stranica jednog automobila (glavna stranica sajta)
  brands/index.vue, brands/[brand].vue
  compare.vue                 # poređenje dva automobila
  about.vue, privacy.vue
```

## Dodavanje novog automobila

1. Napravi novi JSON fajl u `/data/<marka>/<model-godiste>.json` po šablonu iz `types/car.ts`.
2. Ako je marka nova, dodaj je u `data/brands.json`.
3. Ubaci slike u `/public/images/cars/` i referenciraj ih u `slike[].src`.
4. Nema potrebe za restartom build procesa u dev modu — Nuxt automatski detektuje novi fajl
   preko `import.meta.glob` u `useCarsData.ts`.

## Zašto je struktura ovakva (za budući backend)

Sve stranice i komponente zavise isključivo od `useCarsData()` i `useCarSearch()` composable-a,
nikad direktno od JSON fajlova. To znači da se u budućnosti unutrašnjost ta dva composable-a
može zameniti pozivima ka pravom API-ju (npr. `$fetch('/api/cars')` umesto `import.meta.glob`)
bez ijedne izmene u `/pages` ili `/components`. Isti princip važi i za AI obradu podataka —
polje `ai_sazetak` i `najcesce_teme` već postoje u modelu podataka i mogu se popunjavati
automatizovano kad se doda backend/AI pipeline, bez menjanja frontenda.

## Napomene o slikama

Slike automobila trenutno nisu uključene (nema pristupa internetu u ovom okruženju za preuzimanje
fotografija). Fajlovi u `/data/**/*.json` referenciraju putanje poput `/images/cars/kadjar-1.jpg` —
dodaj stvarne fotografije u `/public/images/cars/` pre pokretanja u produkciji, ili zameni sa
URL-ovima ka spoljnom image CDN-u (npr. Cloudinary) uz odgovarajuću izmenu u `nuxt.config.ts` image providera.

## Šta je već podešeno

- Tailwind + custom design tokeni (paleta, tipografija) u `tailwind.config.ts`
- Dark/light mode preko `@nuxtjs/color-mode` (default: dark)
- Nuxt Image za lazy loading i webp/avif konverziju
- SEO preko ugrađenih Nuxt composable-a `useSeoMeta`/`useHead` po stranici (bez dodatnog modula):
  title, description, OG, Twitter Card, JSON-LD (Product, FAQPage, BreadcrumbList, WebSite), canonical URL.
  Domen `https://carvault.example.com` je zakucan u svakom pozivu — zameni ga svojim domenom pre produkcije.
- Fuzzy pretraga preko Fuse.js, i u hero search baru i u full-screen search overlay-u (dostupan iz navbar-a)
- Pristupačnost: fokus-vidljivi outline-i, `prefers-reduced-motion` podrška, aria-label na interaktivnim elementima

## Šta bi trebalo dodati pre produkcije

- Stvarne fotografije automobila
- `sitemap.xml` (može automatski preko `@nuxtjs/seo` uz dodatnu konfiguraciju sajtova/ruta)
- Lighthouse audit i fino podešavanje (trenutno nije mereno jer zahteva pravo build okruženje)
- Više realnih podataka u `/data` (trenutno 3 vozila kao demonstracija strukture)
