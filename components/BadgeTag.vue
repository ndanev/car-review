<template>
  <span
    class="inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium"
    :class="toneClasses"
  >
    <span v-if="icon">{{ icon }}</span>
    <slot />
  </span>
</template>

<script setup lang="ts">
const props = withDefaults(defineProps<{
  tone?: 'neutral' | 'positive' | 'negative' | 'accent'
  icon?: string
}>(), {
  tone: 'neutral',
})

const toneClasses = computed(() => ({
  neutral: 'border-ink-border bg-ink-soft text-mist-dim',
  positive: 'border-success/30 bg-success/10 text-success',
  negative: 'border-danger/30 bg-danger/10 text-danger',
  accent: 'border-bronze/30 bg-bronze/10 text-bronze',
}[props.tone]))
</script>
