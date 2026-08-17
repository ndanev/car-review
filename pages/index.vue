<template>
  <div>
    <!-- Hero -->
    <section class="relative overflow-hidden bg-grid-fade px-4 pb-20 pt-24 sm:px-6 sm:pt-32 lg:px-8">
      <div class="mx-auto max-w-3xl text-center">
        <p class="eyebrow mb-4 animate-fade-up">Objedinjeni pregled iskustava vlasnika</p>
        <h1 class="animate-fade-up font-display text-4xl font-bold leading-[1.1] tracking-tight text-mist sm:text-6xl" style="animation-delay: 60ms">
          Pre nego što kupiš auto,
          <span class="text-bronze">proveri šta vlasnici stvarno kažu.</span>
        </h1>
        <p class="mx-auto mt-6 max-w-xl animate-fade-up text-base text-mist-dim sm:text-lg" style="animation-delay: 120ms">
          Pouzdanost, potrošnja, najčešći kvarovi i AI sažetak — strukturirano, na jednom mestu, bez skrolovanja kroz stotine foruma.
        </p>
        <div class="mt-10 animate-fade-up" style="animation-delay: 180ms">
          <SearchBar />
        </div>
      </div>
    </section>

    <!-- Discovery sections -->
    <CarSection eyebrow="Izdvojeno" title="Popularni modeli" href="/cars" :cars="popular" />
    <CarSection eyebrow="Provereno" title="Najpouzdaniji automobili" href="/cars" :cars="mostReliable" />
    <CarSection eyebrow="Ušteda" title="Najštedljiviji automobili" href="/cars" :cars="mostEconomical" />
    <CarSection eyebrow="Za porodicu" title="Najbolji porodični automobili" href="/cars" :cars="bestFamily" />
    <CarSection eyebrow="SUV" title="Najbolji SUV modeli" href="/cars" :cars="bestSuv" />
    <CarSection eyebrow="Zajednica" title="Najčitanije recenzije" href="/cars" :cars="mostRated" />
    <CarSection eyebrow="Sveže" title="Najnovije dodati automobili" href="/cars" :cars="newlyAdded" />

    <!-- Brands strip -->
    <section class="border-t border-ink-border bg-ink-soft px-4 py-16 sm:px-6 lg:px-8">
      <div class="mx-auto max-w-7xl">
        <p class="eyebrow mb-1.5">Pretraži po marci</p>
        <h2 class="mb-8 font-display text-2xl font-bold text-mist sm:text-3xl">Popularne marke</h2>
        <div class="grid grid-cols-2 gap-4 sm:grid-cols-4">
          <NuxtLink
            v-for="brand in brands"
            :key="brand.slug"
            :to="`/brands/${brand.slug}`"
            class="card flex flex-col items-center gap-2 px-4 py-8 text-center transition-transform hover:-translate-y-1"
          >
            <span class="font-display text-lg font-semibold text-mist">{{ brand.naziv }}</span>
            <span class="font-mono text-xs text-mist-faint">{{ brand.broj_modela }} modela</span>
          </NuxtLink>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
const {
  brands,
  getPopularCars,
  getMostReliable,
  getMostEconomical,
  getBestFamily,
  getBestSuv,
  getNewlyAdded,
  getMostRated,
} = useCarsData()

const popular = getPopularCars(8)
const mostReliable = getMostReliable(8)
const mostEconomical = getMostEconomical(8)
const bestFamily = getBestFamily(8)
const bestSuv = getBestSuv(8)
const newlyAdded = getNewlyAdded(8)
const mostRated = getMostRated(8)

useSeoMeta({
  title: 'CarVault — Sve o vašem automobilu, na jednom mestu',
  description: 'Strukturiran pregled i AI sažetak iskustava vlasnika automobila: pouzdanost, potrošnja, kvarovi i još mnogo toga.',
  ogTitle: 'CarVault — Sve o vašem automobilu, na jednom mestu',
  ogDescription: 'Strukturiran pregled i AI sažetak iskustava vlasnika automobila.',
  ogType: 'website',
  twitterCard: 'summary_large_image',
})

useHead({
  link: [{ rel: 'canonical', href: 'https://carvault.example.com/' }],
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: 'CarVault',
        url: 'https://carvault.example.com/',
        potentialAction: {
          '@type': 'SearchAction',
          target: 'https://carvault.example.com/cars?q={search_term_string}',
          'query-input': 'required name=search_term_string',
        },
      }),
    },
  ],
})
</script>
