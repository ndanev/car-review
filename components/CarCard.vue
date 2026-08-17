<template>
  <NuxtLink
    :to="`/cars/${slugify(car.marka)}/${car.id}`"
    class="card group block overflow-hidden animate-fade-up"
  >
    <div class="relative aspect-[4/3] overflow-hidden bg-ink-soft">
      <NuxtImg
        v-if="car.slike[0]"
        :src="car.slike[0].src"
        :alt="car.slike[0].alt"
        class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        loading="lazy"
        width="480"
        height="360"
      />
      <div class="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
      <span class="absolute left-3 top-3 rounded-full bg-ink/70 px-2.5 py-1 font-mono text-[11px] text-mist backdrop-blur">
        {{ car.tip_karoserije }}
      </span>
    </div>
    <div class="p-5">
      <div class="flex items-start justify-between gap-2">
        <div>
          <h3 class="font-display text-base font-semibold text-mist">{{ car.marka }} {{ car.model }}</h3>
          <p class="mt-0.5 text-xs text-mist-faint">{{ car.godiste }}. godište</p>
        </div>
        <span class="shrink-0 font-mono text-sm text-bronze">{{ car.pouzdanost }}%</span>
      </div>
      <RatingStars :rating="car.ocena_vlasnika" class="mt-3" />
    </div>
  </NuxtLink>
</template>

<script setup lang="ts">
import type { Car } from '~/types/car'

defineProps<{ car: Car }>()
</script>
