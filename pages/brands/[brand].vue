<template>
  <div class="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
    <Breadcrumbs :items="[{ label: 'Marke', to: '/brands' }, { label: brandName }]" />

    <h1 class="mb-10 mt-4 font-display text-3xl font-bold text-mist sm:text-4xl">{{ brandName }}</h1>

    <div v-if="models.length" class="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      <CarCard v-for="car in models" :key="car.id" :car="car" />
    </div>
    <p v-else class="text-mist-faint">Trenutno nemamo modele ove marke u bazi.</p>
  </div>
</template>

<script setup lang="ts">
const route = useRoute()
const brandSlug = route.params.brand as string

const { getCarsByBrand, brands } = useCarsData()
const models = getCarsByBrand(brandSlug)
const brandName = brands.find((b) => b.slug === brandSlug)?.naziv ?? (models[0]?.marka ?? brandSlug)

if (!models.length && !brands.find((b) => b.slug === brandSlug)) {
  throw createError({ statusCode: 404, statusMessage: 'Marka nije pronađena' })
}

useSeoMeta({
  title: `${brandName} — svi modeli`,
  description: `Pregledaj sve ${brandName} modele sa podacima o pouzdanosti, potrošnji i iskustvima vlasnika.`,
})
</script>
