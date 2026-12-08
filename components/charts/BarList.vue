<script setup lang="ts">
// Barras horizontais "top N" (composição). Base: Barras.vue da assistente.
import { computed } from 'vue'
import type { BarItem } from '../types'
const props = withDefaults(defineProps<{ items: BarItem[]; max?: number; limit?: number }>(), { limit: 8 })
const shown = computed(() => props.items.slice(0, props.limit))
const top = computed(() => props.max ?? Math.max(1, ...shown.value.map((i) => i.value)))
</script>

<template>
  <ul class="hl-bars">
    <li v-for="item in shown" :key="item.label">
      <component :is="item.to ? 'a' : 'span'" :href="item.to" class="label" :title="item.label">{{ item.label }}</component>
      <span class="track" aria-hidden="true"><span class="fill" :style="{ width: `${(item.value / top) * 100}%` }" /></span>
      <span class="value tabular">{{ item.text ?? item.value }}</span>
    </li>
  </ul>
</template>

