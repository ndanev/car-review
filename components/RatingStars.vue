<template>
  <div class="flex items-center gap-1.5" role="img" :aria-label="`Ocena ${rating} od 5`">
    <svg v-for="i in 5" :key="i" width="16" height="16" viewBox="0 0 24 24" :fill="starFill(i)" aria-hidden="true">
      <path d="M12 2.5l2.9 6.15 6.6.72-4.9 4.62 1.3 6.5-5.9-3.35-5.9 3.35 1.3-6.5-4.9-4.62 6.6-.72L12 2.5z" :stroke="starFill(i) === 'none' ? '#3a4250' : 'none'" stroke-width="1" />
    </svg>
    <span class="ml-1 font-mono text-sm text-mist-dim">{{ rating.toFixed(1) }}</span>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{ rating: number }>()

function starFill(index: number) {
  return index <= Math.round(props.rating) ? '#C08552' : 'none'
}
</script>
