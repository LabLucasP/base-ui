<script setup lang="ts">
import { computed } from 'vue'
const props = withDefaults(defineProps<{ values: number[]; width?: number; height?: number }>(), { width: 80, height: 20 })
const path = computed(() => {
  const v = props.values
  if (v.length < 2) return ''
  const min = Math.min(...v), max = Math.max(...v), span = max - min || 1
  return v.map((y, i) => `${i ? 'L' : 'M'}${((i / (v.length - 1)) * props.width).toFixed(1)},${(props.height - ((y - min) / span) * (props.height - 2) - 1).toFixed(1)}`).join(' ')
})
</script>

<template>
  <svg class="hl-spark" :width="width" :height="height" :viewBox="`0 0 ${width} ${height}`" aria-hidden="true">
    <path :d="path" fill="none" stroke="var(--chart-1)" stroke-width="1.5" vector-effect="non-scaling-stroke" />
  </svg>
</template>
