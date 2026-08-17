<template>
  <section class="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
    <div class="mb-6 flex items-end justify-between gap-4">
      <div>
        <p v-if="eyebrow" class="eyebrow mb-1.5">{{ eyebrow }}</p>
        <h2 class="font-display text-2xl font-bold text-mist sm:text-3xl">{{ title }}</h2>
      </div>
      <NuxtLink v-if="href" :to="href" class="hidden shrink-0 text-sm text-bronze hover:text-bronze-light sm:inline-flex">
        Prikaži sve →
      </NuxtLink>
    </div>

    <div v-if="cars.length" class="-mx-4 flex snap-x gap-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-6 sm:overflow-visible sm:px-0 lg:grid-cols-3 xl:grid-cols-4">
      <div v-for="car in cars" :key="car.id" class="w-64 shrink-0 snap-start sm:w-auto">
        <CarCard :car="car" />
      </div>
    </div>
    <p v-else class="text-sm text-mist-faint">Uskoro dodajemo vozila u ovu kategoriju.</p>
  </section>
</template>

<script setup lang="ts">
import type { Car } from '~/types/car'

defineProps<{
  title: string
  eyebrow?: string
  href?: string
  cars: Car[]
}>()
</script>
