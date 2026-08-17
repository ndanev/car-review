<template>
  <div class="relative flex items-center justify-center" :style="{ width: `${size}px`, height: `${size}px` }">
    <svg :width="size" :height="size" :viewBox="`0 0 ${size} ${size}`" aria-hidden="true">
      <!-- track -->
      <circle
        :cx="size / 2" :cy="size / 2" :r="radius"
        fill="none" stroke="#232A34" :stroke-width="stroke"
        :stroke-dasharray="circumference"
        :stroke-dashoffset="circumference * (1 - sweep)"
        transform="rotate(-210 0 0)"
        :transform-origin="`${size / 2}px ${size / 2}px`"
      />
      <!-- value -->
      <circle
        :cx="size / 2" :cy="size / 2" :r="radius"
        fill="none" :stroke="color" :stroke-width="stroke" stroke-linecap="round"
        :stroke-dasharray="circumference"
        :style="dashStyle"
        transform="rotate(-210 0 0)"
        :transform-origin="`${size / 2}px ${size / 2}px`"
      />
      <!-- tick marks -->
      <g v-for="i in 5" :key="i" :transform="`rotate(${-105 + (i - 1) * 52.5} ${size / 2} ${size / 2})`">
        <line :x1="size / 2" :y1="4" :x2="size / 2" :y2="9" stroke="#3a4250" stroke-width="1.5" />
      </g>
    </svg>
    <div class="absolute flex flex-col items-center">
      <span class="font-mono text-2xl font-bold text-mist">{{ display }}</span>
      <span v-if="unit" class="text-[10px] uppercase tracking-wider text-mist-faint">{{ unit }}</span>
    </div>
  </div>
</template>

<script setup lang="ts">
const props = withDefaults(defineProps<{
  value: number // 0-100
  size?: number
  stroke?: number
  unit?: string
  label?: string
}>(), {
  size: 96,
  stroke: 8,
  unit: '',
})

const radius = computed(() => props.size / 2 - props.stroke)
const circumference = computed(() => 2 * Math.PI * radius.value)
const sweep = 0.708 // 255deg / 360deg — a dashboard-style dial doesn't close the full circle

const color = computed(() => {
  if (props.value >= 80) return '#6FAE8D'
  if (props.value >= 60) return '#C08552'
  return '#C1614F'
})

const dashStyle = computed(() => {
  const offset = circumference.value * (1 - sweep * (props.value / 100))
  return {
    strokeDashoffset: offset,
    transition: 'stroke-dashoffset 1s cubic-bezier(0.16, 1, 0.3, 1)',
  }
})

const display = computed(() => Math.round(props.value))
</script>
