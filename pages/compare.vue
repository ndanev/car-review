<template>
  <div class="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
    <p class="eyebrow mb-1.5">Odluči se lakše</p>
    <h1 class="mb-2 font-display text-3xl font-bold text-mist sm:text-4xl">Uporedi automobile</h1>
    <p class="mb-10 max-w-2xl text-mist-dim">Izaberi dva automobila da uporediš pouzdanost, potrošnju i iskustva vlasnika jedno pored drugog.</p>

    <div class="mb-12 grid grid-cols-1 gap-4 sm:grid-cols-2">
      <select v-model="leftId" class="rounded-xl border border-ink-border bg-ink-surface px-4 py-3 text-mist focus:border-bronze/50 focus:outline-none">
        <option value="" disabled>Izaberi prvi automobil</option>
        <option v-for="c in cars" :key="c.id" :value="c.id">{{ c.marka }} {{ c.model }} ({{ c.godiste }})</option>
      </select>
      <select v-model="rightId" class="rounded-xl border border-ink-border bg-ink-surface px-4 py-3 text-mist focus:border-bronze/50 focus:outline-none">
        <option value="" disabled>Izaberi drugi automobil</option>
        <option v-for="c in cars" :key="c.id" :value="c.id">{{ c.marka }} {{ c.model }} ({{ c.godiste }})</option>
      </select>
    </div>

    <div v-if="left && right" class="grid grid-cols-1 gap-6 sm:grid-cols-2">
      <div v-for="c in [left, right]" :key="c.id" class="card p-6">
        <h2 class="font-display text-lg font-bold text-mist">{{ c.marka }} {{ c.model }}</h2>
        <p class="mb-4 text-xs text-mist-faint">{{ c.godiste }} · {{ c.tip_karoserije }}</p>

        <div class="flex items-center gap-6">
          <GaugeChart :value="c.pouzdanost" :size="80" unit="Pouzd." />
          <div>
            <RatingStars :rating="c.ocena_vlasnika" />
            <p class="mt-1 text-xs text-mist-faint">{{ c.broj_ocena }} ocena</p>
          </div>
        </div>

        <dl class="mt-6 space-y-3 text-sm">
          <div class="flex justify-between border-b border-ink-border pb-2">
            <dt class="text-mist-faint">Potrošnja</dt>
            <dd class="text-mist">{{ c.prosecna_potrosnja }}</dd>
          </div>
          <div class="flex justify-between border-b border-ink-border pb-2">
            <dt class="text-mist-faint">Održavanje</dt>
            <dd class="text-mist">{{ c.prosecni_troskovi_odrzavanja }}</dd>
          </div>
          <div class="flex justify-between border-b border-ink-border pb-2">
            <dt class="text-mist-faint">Ponovo bi kupili</dt>
            <dd class="font-mono text-bronze">{{ c.ponovna_kupovina_procenat }}%</dd>
          </div>
        </dl>

        <NuxtLink :to="`/cars/${slugify(c.marka)}/${c.id}`" class="btn-ghost mt-6 w-full">Detaljnije</NuxtLink>
      </div>
    </div>
    <p v-else class="text-mist-faint">Izaberi dva automobila iznad da vidiš poređenje.</p>
  </div>
</template>

<script setup lang="ts">
const { cars } = useCarsData()
const leftId = ref('')
const rightId = ref('')

const left = computed(() => cars.find((c) => c.id === leftId.value))
const right = computed(() => cars.find((c) => c.id === rightId.value))

useSeoMeta({
  title: 'Uporedi automobile',
  description: 'Uporedi pouzdanost, potrošnju i iskustva vlasnika dva automobila jedno pored drugog.',
})
</script>
