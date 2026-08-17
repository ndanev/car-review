<template>
  <div class="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
    <p class="eyebrow mb-1.5">Katalog</p>
    <h1 class="mb-10 font-display text-3xl font-bold text-mist sm:text-4xl">Marke</h1>

    <div class="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
      <NuxtLink
        v-for="brand in brands"
        :key="brand.slug"
        :to="`/brands/${brand.slug}`"
        class="card flex flex-col items-center gap-2 px-4 py-10 text-center transition-transform hover:-translate-y-1"
      >
        <span class="font-display text-xl font-semibold text-mist">{{ brand.naziv }}</span>
        <span class="font-mono text-xs text-mist-faint">{{ brand.broj_modela }} modela</span>
      </NuxtLink>
    </div>
  </div>
</template>

<script setup lang="ts">
const { brands } = useCarsData()

useSeoMeta({
  title: 'Marke automobila',
  description: 'Pregledaj sve marke automobila i njihove modele sa strukturiranim podacima o pouzdanosti i iskustvima vlasnika.',
})
</script>
