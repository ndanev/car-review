<template>
  <div v-if="car">
    <!-- Hero -->
    <section class="relative">
      <div class="relative h-[52vh] min-h-[380px] w-full overflow-hidden bg-ink-soft">
        <NuxtImg
          v-if="car.slike[0]"
          :src="car.slike[0].src"
          :alt="car.slike[0].alt"
          class="h-full w-full object-cover"
          loading="eager"
          width="1600"
          height="900"
        />
        <div class="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent" />
      </div>

      <div class="mx-auto -mt-24 max-w-5xl px-4 sm:px-6 lg:px-8">
        <div class="relative animate-fade-up rounded-3xl border border-ink-border bg-ink-surface/90 p-6 shadow-card backdrop-blur-xl sm:p-10">
          <Breadcrumbs :items="[{ label: car.marka, to: `/brands/${slugify(car.marka)}` }, { label: car.model }]" />

          <div class="mt-4 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <h1 class="font-display text-3xl font-bold text-mist sm:text-4xl">{{ car.marka }} {{ car.model }}</h1>
              <p class="mt-1 text-mist-dim">{{ car.godiste }}. godište · {{ car.tip_karoserije }}</p>
              <RatingStars :rating="car.ocena_vlasnika" class="mt-3" />
              <p class="mt-1 text-xs text-mist-faint">na osnovu {{ car.broj_ocena }} ocena vlasnika</p>
            </div>
            <GaugeChart :value="car.pouzdanost" :size="104" unit="Pouzdanost" />
          </div>
        </div>
      </div>
    </section>

    <div class="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8">
      <!-- AI conclusion -->
      <section class="card animate-fade-up p-6 sm:p-8">
        <p class="eyebrow mb-3">AI zaključak</p>
        <p class="text-lg leading-relaxed text-mist">{{ car.ai_sazetak }}</p>
      </section>

      <!-- Most mentioned themes -->
      <section class="mt-10">
        <h2 class="mb-4 font-display text-xl font-bold text-mist">Šta ljudi najčešće kažu?</h2>
        <div class="flex flex-wrap gap-2">
          <BadgeTag
            v-for="(tema, i) in car.najcesce_teme"
            :key="i"
            :tone="isNegativeTheme(tema) ? 'negative' : 'positive'"
          >
            {{ tema }}
          </BadgeTag>
        </div>
      </section>

      <!-- Info cards grid -->
      <section class="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2">
        <InfoCard icon="✅" title="Prednosti">
          <ProsConsList :items="car.prednosti" tone="positive" />
        </InfoCard>

        <InfoCard icon="❌" title="Mane">
          <ProsConsList :items="car.mane" tone="negative" />
        </InfoCard>

        <InfoCard icon="🔧" title="Najčešći kvarovi" class="sm:col-span-2">
          <ul class="grid gap-3 sm:grid-cols-2">
            <li v-for="(kvar, i) in car.najcesci_kvarovi" :key="i" class="flex items-start justify-between gap-3 rounded-xl border border-ink-border bg-ink px-4 py-3">
              <div>
                <p class="text-sm font-medium text-mist">{{ kvar.naziv }}</p>
                <p v-if="kvar.opis" class="mt-0.5 text-xs text-mist-faint">{{ kvar.opis }}</p>
              </div>
              <div class="shrink-0 text-right">
                <BadgeTag :tone="frequencyTone(kvar.ucestalost)">{{ frequencyLabel(kvar.ucestalost) }}</BadgeTag>
                <p v-if="kvar.prosecan_trosak_eur" class="mt-1.5 font-mono text-xs text-mist-faint">~{{ kvar.prosecan_trosak_eur }} €</p>
              </div>
            </li>
          </ul>
        </InfoCard>

        <InfoCard icon="⛽" title="Potrošnja">
          <p class="text-2xl font-bold text-mist">{{ car.prosecna_potrosnja }}</p>
          <ul class="mt-4 space-y-2">
            <li v-for="(m, i) in car.motorizacije" :key="i" class="flex items-center justify-between text-sm text-mist-dim">
              <span>{{ m.naziv }} <span class="text-mist-faint">({{ m.gorivo }})</span></span>
              <span class="font-mono text-bronze">{{ m.prosecna_potrosnja_l100km ?? m.prosecna_potrosnja_kwh100km }} {{ m.prosecna_potrosnja_l100km ? 'L' : 'kWh' }}/100km</span>
            </li>
          </ul>
        </InfoCard>

        <InfoCard icon="💰" title="Troškovi održavanja">
          <p class="text-lg leading-relaxed text-mist">{{ car.prosecni_troskovi_odrzavanja }}</p>
        </InfoCard>

        <InfoCard v-if="car.iskustva_100k_km" icon="🛣️" title="Iskustva nakon 100.000 km" class="sm:col-span-2">
          <p class="text-sm leading-relaxed text-mist-dim">{{ car.iskustva_100k_km }}</p>
        </InfoCard>

        <InfoCard icon="⭐" title="Pouzdanost">
          <div class="flex items-center gap-6">
            <GaugeChart :value="car.pouzdanost" :size="88" />
            <p class="text-sm text-mist-dim">Ocena pouzdanosti na osnovu prijavljenih kvarova i učestalosti servisnih intervencija.</p>
          </div>
        </InfoCard>

        <InfoCard icon="❤️" title="Da li bi vlasnici ponovo kupili?">
          <div class="flex items-center gap-6">
            <GaugeChart :value="car.ponovna_kupovina_procenat" :size="88" unit="%" />
            <p class="text-sm text-mist-dim">{{ car.ponovna_kupovina_procenat }}% vlasnika bi ponovo izabralo isti model.</p>
          </div>
        </InfoCard>
      </section>

      <!-- FAQ -->
      <section class="mt-14">
        <h2 class="mb-2 font-display text-2xl font-bold text-mist">Često postavljana pitanja</h2>
        <div class="card px-6 sm:px-8">
          <FaqAccordion :items="car.faq" />
        </div>
      </section>

      <!-- Sources -->
      <section class="mt-14">
        <h2 class="mb-4 font-display text-xl font-bold text-mist">Izvori</h2>
        <SourcesList :items="car.izvori" />
      </section>
    </div>
  </div>
</template>

<script setup lang="ts">
const route = useRoute()
const { getCarById } = useCarsData()

const car = getCarById(route.params.model as string)

if (!car) {
  throw createError({ statusCode: 404, statusMessage: 'Automobil nije pronađen' })
}

const negativeHints = ['problem', 'kvar', 'osetljiv', 'ume da pravi']
function isNegativeTheme(tema: string) {
  return negativeHints.some((h) => tema.toLowerCase().includes(h))
}

function frequencyTone(freq: string): 'positive' | 'neutral' | 'negative' {
  if (freq === 'retko') return 'positive'
  if (freq === 'povremeno') return 'neutral'
  return 'negative'
}
function frequencyLabel(freq: string) {
  return { retko: 'Retko', povremeno: 'Povremeno', cesto: 'Često' }[freq] ?? freq
}

const title = `${car.marka} ${car.model} ${car.godiste} — iskustva vlasnika i pouzdanost`
const description = car.ai_sazetak

useSeoMeta({
  title,
  description,
  ogTitle: title,
  ogDescription: description,
  ogImage: car.slike[0] ? `https://carvault.example.com${car.slike[0].src}` : undefined,
  ogType: 'article',
  twitterCard: 'summary_large_image',
})

useHead({
  link: [{ rel: 'canonical', href: `https://carvault.example.com/cars/${slugify(car.marka)}/${car.id}` }],
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Product',
        name: `${car.marka} ${car.model} ${car.godiste}`,
        image: car.slike.map((s) => `https://carvault.example.com${s.src}`),
        description: car.ai_sazetak,
        aggregateRating: {
          '@type': 'AggregateRating',
          ratingValue: car.ocena_vlasnika,
          reviewCount: car.broj_ocena,
          bestRating: 5,
        },
      }),
    },
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: car.faq.map((f) => ({
          '@type': 'Question',
          name: f.pitanje,
          acceptedAnswer: { '@type': 'Answer', text: f.odgovor },
        })),
      }),
    },
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Početna', item: 'https://carvault.example.com/' },
          { '@type': 'ListItem', position: 2, name: car.marka, item: `https://carvault.example.com/brands/${slugify(car.marka)}` },
          { '@type': 'ListItem', position: 3, name: car.model, item: `https://carvault.example.com/cars/${slugify(car.marka)}/${car.id}` },
        ],
      }),
    },
  ],
})
</script>
