<script setup lang="ts">
// Colunas de série temporal com eixo, dica e foco por teclado. Base: Colunas.vue da assistente.
// Gráficos detalhados/customizáveis usam ECharts (D6); este é o leve da home.
import { computed, ref } from 'vue'
import type { ColumnItem } from '../types'
const props = withDefaults(defineProps<{ items: ColumnItem[]; description: string; height?: number }>(), { height: 120 })
const active = ref<number | null>(null)
const max = computed(() => Math.max(1, ...props.items.map((i) => i.value)))
const gap = 0.25
const w = computed(() => 100 / Math.max(1, props.items.length))
</script>

<template>
  <figure class="hl-columns" :aria-label="description">
    <svg :viewBox="`0 0 100 ${height}`" preserveAspectRatio="none" :style="{ height: `${height}px` }" role="img" :aria-label="description">
      <line x1="0" :y1="height - 0.5" x2="100" :y2="height - 0.5" class="base" />
      <rect v-for="(item, i) in items" :key="item.label" class="mark" :class="{ dim: active !== null && active !== i }"
        :x="i * w + (w * gap) / 2" :width="w * (1 - gap)" :y="height - (item.value / max) * (height - 4)" :height="Math.max(0.5, (item.value / max) * (height - 4))"
        tabindex="0" :aria-label="item.tooltip ?? `${item.label}: ${item.value}`"
        @mouseenter="active = i" @mouseleave="active = null" @focus="active = i" @blur="active = null" />
    </svg>
    <div v-if="active !== null" class="tip" :style="{ left: `${(active + 0.5) * w}%` }">{{ items[active]!.tooltip ?? `${items[active]!.label}: ${items[active]!.value}` }}</div>
    <figcaption class="axis tabular"><span>{{ items[0]?.label }}</span><span>{{ items[items.length - 1]?.label }}</span></figcaption>
  </figure>
</template>

<style>
.hl-columns { position: relative; margin: 0; }
.hl-columns svg { width: 100%; display: block; overflow: visible; }
.hl-columns .base { stroke: var(--grid); stroke-width: 1; vector-effect: non-scaling-stroke; }
.hl-columns .mark { fill: var(--chart-1); transition: opacity var(--dur-fast); outline: none; }
.hl-columns .mark.dim { opacity: .45; }
.hl-columns .axis { display: flex; justify-content: space-between; color: var(--text-muted); font-size: var(--fs-12); margin-top: 6px; }
.hl-columns .tip { position: absolute; top: -6px; transform: translate(-50%, -100%); background: var(--tooltip-bg); color: var(--tooltip-text);
  font-size: var(--fs-12); padding: 4px 8px; border-radius: var(--radius-control); white-space: nowrap; pointer-events: none; z-index: 5; }
</style>
