<template>
  <div>
    <p class="mb-4 text-sm text-mist-faint">
      Sažetak na ovoj stranici je AI-generisan na osnovu javno dostupnih iskustava vlasnika. Ne prikazujemo kompletne tekstove sa drugih sajtova — za ceo sadržaj posetite originalni izvor.
    </p>
    <ul class="flex flex-wrap gap-3">
      <li v-for="(izvor, i) in items" :key="i">
        <a
          :href="izvor.url"
          target="_blank"
          rel="noopener nofollow"
          class="btn-ghost text-sm"
        >
          {{ izvor.naziv }}
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M7 17L17 7M7 7h10v10" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" /></svg>
          Pročitaj original
        </a>
      </li>
    </ul>
  </div>
</template>

<script setup lang="ts">
import type { Izvor } from '~/types/car'

defineProps<{ items: Izvor[] }>()
</script>
