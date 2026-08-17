<template>
  <div class="card p-6">
    <div class="mb-3 flex items-center gap-2.5">
      <span class="text-xl" aria-hidden="true">{{ icon }}</span>
      <h3 class="font-display text-sm font-semibold uppercase tracking-wide text-mist-dim">{{ title }}</h3>
    </div>
    <slot />
  </div>
</template>

<script setup lang="ts">
defineProps<{ icon: string; title: string }>()
</script>
