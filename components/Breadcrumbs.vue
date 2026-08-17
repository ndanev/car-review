<template>
  <nav aria-label="Breadcrumb" class="flex flex-wrap items-center gap-1.5 text-sm text-mist-faint">
    <NuxtLink to="/" class="hover:text-bronze">Početna</NuxtLink>
    <template v-for="(item, i) in items" :key="i">
      <span aria-hidden="true">/</span>
      <NuxtLink v-if="item.to" :to="item.to" class="hover:text-bronze">{{ item.label }}</NuxtLink>
      <span v-else class="text-mist-dim">{{ item.label }}</span>
    </template>
  </nav>
</template>

<script setup lang="ts">
defineProps<{
  items: Array<{ label: string; to?: string }>
}>()
</script>
