<template>
  <div class="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
    <p class="eyebrow mb-1.5">Katalog</p>
    <h1 class="mb-2 font-display text-3xl font-bold text-mist sm:text-4xl">Svi automobili</h1>
    <p class="mb-10 max-w-2xl text-mist-dim">Pregledaj sva vozila u bazi, sa strukturiranim podacima o pouzdanosti, potrošnji i najčešćim kvarovima.</p>

    <div class="mb-8 flex flex-wrap gap-2">
      <button
        v-for="opt in bodyTypes"
        :key="opt"
        class="rounded-full border px-4 py-1.5 text-sm transition-colors"
        :class="activeType === opt ? 'border-bronze bg-bronze/10 text-bronze' : 'border-ink-border text-mist-dim hover:border-bronze/40'"
        @click="activeType = activeType === opt ? null : opt"
      >
        {{ opt }}
      </button>
    </div>

    <div v-if="filtered.length" class="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      <CarCard v-for="car in filtered" :key="car.id" :car="car" />
    </div>
    <p v-else class="text-mist-faint">Nema vozila za odabrani filter.</p>
  </div>
</template>

<script setup lang="ts">
const { cars } = useCarsData()
const activeType = ref<string | null>(null)

const bodyTypes = computed(() => [...new Set(cars.map((c) => c.tip_karoserije))])

const filtered = computed(() =>
  activeType.value ? cars.filter((c) => c.tip_karoserije === activeType.value) : cars
)

useSeoMeta({
  title: 'Svi automobili',
  description: 'Kompletan katalog automobila sa podacima o pouzdanosti, potrošnji i iskustvima vlasnika.',
})
</script>
