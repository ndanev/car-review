<template>
  <div class="relative mx-auto w-full max-w-xl">
    <div class="flex items-center gap-3 rounded-full border border-ink-border bg-ink-surface px-5 py-4 shadow-card transition-colors focus-within:border-bronze/50">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true" class="shrink-0 text-bronze"><path d="M11 19a8 8 0 100-16 8 8 0 000 16zM21 21l-4.35-4.35" stroke="currentColor" stroke-width="2" stroke-linecap="round" /></svg>
      <input
        v-model="query"
        type="text"
        placeholder="Pronađi automobil… npr. Renault Kadjar, Golf 7, BMW F30"
        class="w-full bg-transparent text-mist placeholder:text-mist-faint focus:outline-none"
        aria-label="Pronađi automobil"
        @focus="focused = true"
        @blur="onBlur"
      >
    </div>

    <ul
      v-if="focused && results.length"
      class="absolute z-20 mt-2 w-full overflow-hidden rounded-2xl border border-ink-border bg-ink-surface shadow-card animate-fade-up"
    >
      <li v-for="car in results" :key="car.id">
        <NuxtLink
          :to="`/cars/${slugify(car.marka)}/${car.id}`"
          class="flex items-center justify-between px-5 py-3 transition-colors hover:bg-ink"
        >
          <span class="text-sm text-mist">{{ car.marka }} {{ car.model }} <span class="text-mist-faint">'{{ String(car.godiste).slice(2) }}</span></span>
          <span class="font-mono text-xs text-bronze">{{ car.tip_karoserije }}</span>
        </NuxtLink>
      </li>
    </ul>

    <div class="mt-4 flex flex-wrap justify-center gap-2">
      <button
        v-for="example in examples"
        :key="example"
        class="rounded-full border border-ink-border px-3 py-1.5 text-xs text-mist-dim transition-colors hover:border-bronze/50 hover:text-bronze"
        @click="query = example"
      >
        {{ example }}
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
const { search } = useCarSearch()
const query = ref('')
const focused = ref(false)

const examples = ['Renault Kadjar', 'Volkswagen Golf 7', 'BMW F30', 'Audi A4 B9']

const results = computed(() => search(query.value, 6))

function onBlur() {
  // Delay so a click on a result registers before the list unmounts.
  setTimeout(() => (focused.value = false), 150)
}
</script>
