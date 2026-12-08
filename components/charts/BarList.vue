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

<style>
.hl-bars { list-style: none; margin: 0; padding: 0; display: grid; gap: var(--sp-2); }
.hl-bars li { display: grid; grid-template-columns: minmax(72px, 32%) 1fr auto; align-items: center; gap: var(--sp-3); font-size: var(--fs-13); }
.hl-bars .label { color: var(--text-muted); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; text-decoration: none; }
.hl-bars a.label:hover { color: var(--text); }
.hl-bars .track { height: 8px; border-radius: 4px; background: var(--surface-2); overflow: hidden; }
.hl-bars .fill { display: block; height: 100%; min-width: 2px; background: var(--chart-1); border-radius: 0 4px 4px 0; }
.hl-bars .value { text-align: right; }
</style>
