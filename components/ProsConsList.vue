<template>
  <ul class="space-y-2.5">
    <li v-for="(item, i) in items" :key="i" class="flex items-start gap-2.5 text-sm text-mist-dim">
      <span :class="tone === 'positive' ? 'text-success' : 'text-danger'" class="mt-0.5 shrink-0" aria-hidden="true">
        {{ tone === 'positive' ? '✓' : '✕' }}
      </span>
      {{ item }}
    </li>
  </ul>
</template>

<script setup lang="ts">
defineProps<{
  items: string[]
  tone: 'positive' | 'negative'
}>()
</script>
