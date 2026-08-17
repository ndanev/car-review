<template>
  <div class="fixed inset-0 z-50 flex items-start justify-center bg-ink/80 px-4 pt-24 backdrop-blur-sm animate-fade-in" @click.self="$emit('close')">
    <div class="w-full max-w-xl card animate-fade-up p-2">
      <div class="flex items-center gap-3 border-b border-ink-border px-4 py-3">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true" class="text-bronze"><path d="M11 19a8 8 0 100-16 8 8 0 000 16zM21 21l-4.35-4.35" stroke="currentColor" stroke-width="2" stroke-linecap="round" /></svg>
        <input
          ref="inputRef"
          v-model="query"
          type="text"
          placeholder="Pronađi automobil, npr. Renault Kadjar"
          class="w-full bg-transparent text-mist placeholder:text-mist-faint focus:outline-none"
          aria-label="Pretraga automobila"
          @keydown.esc="$emit('close')"
        >
        <button class="text-xs text-mist-faint hover:text-mist" @click="$emit('close')">ESC</button>
      </div>

      <ul v-if="results.length" class="max-h-96 overflow-y-auto py-2">
        <li v-for="car in results" :key="car.id">
          <NuxtLink
            :to="`/cars/${slugify(car.marka)}/${car.id}`"
            class="flex items-center justify-between px-4 py-3 transition-colors hover:bg-ink"
            @click="$emit('close')"
          >
            <span class="text-sm text-mist">{{ car.marka }} {{ car.model }} <span class="text-mist-faint">'{{ String(car.godiste).slice(2) }}</span></span>
            <span class="font-mono text-xs text-bronze">{{ car.tip_karoserije }}</span>
          </NuxtLink>
        </li>
      </ul>
      <p v-else-if="query.trim().length > 1" class="px-4 py-6 text-sm text-mist-faint">
        Nema rezultata za "{{ query }}".
      </p>
      <p v-else class="px-4 py-6 text-sm text-mist-faint">
        Počni da kucaš naziv marke ili modela.
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
defineEmits(['close'])

const { search } = useCarSearch()
const query = ref('')
const inputRef = ref<HTMLInputElement | null>(null)

const results = computed(() => search(query.value, 8))

onMounted(() => {
  nextTick(() => inputRef.value?.focus())
})
</script>
