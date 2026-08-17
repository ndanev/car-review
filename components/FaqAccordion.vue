<template>
  <div class="divide-y divide-ink-border">
    <div v-for="(item, i) in items" :key="i" class="py-1">
      <button
        class="flex w-full items-center justify-between gap-4 py-4 text-left"
        :aria-expanded="openIndex === i"
        @click="openIndex = openIndex === i ? null : i"
      >
        <span class="font-medium text-mist">{{ item.pitanje }}</span>
        <svg
          width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"
          class="shrink-0 text-bronze transition-transform duration-300"
          :class="{ 'rotate-180': openIndex === i }"
        >
          <path d="M6 9l6 6 6-6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
      </button>
      <div
        class="grid overflow-hidden transition-all duration-300 ease-out"
        :style="{ gridTemplateRows: openIndex === i ? '1fr' : '0fr' }"
      >
        <div class="overflow-hidden">
          <p class="pb-4 text-sm leading-relaxed text-mist-dim">{{ item.odgovor }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { FaqItem } from '~/types/car'

defineProps<{ items: FaqItem[] }>()
const openIndex = ref<number | null>(0)
</script>
