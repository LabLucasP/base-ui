<script setup lang="ts">
// KPI: rótulo, valor já formatado, variação e sparkline opcionais. Clique leva ao detalhe filtrado.
import { computed, type Component } from 'vue'
import Sparkline from '../charts/Sparkline.vue'
import { change } from '../../composables/useFormat'
const props = defineProps<{
  label: string; value: string; unit?: string; icon?: Component; to?: string
  delta?: number; deltaGood?: 'up' | 'down'; spark?: number[]; hint?: string
}>()
const deltaTone = computed(() => {
  if (props.delta === undefined || props.delta === 0 || !props.deltaGood) return 'neutral'
  return (props.delta > 0) === (props.deltaGood === 'up') ? 'ok' : 'danger'
})
</script>

<template>
  <component :is="to ? 'a' : 'section'" :href="to" class="hl-kpi" :title="hint">
    <span class="hl-kpi-label"><component :is="icon" v-if="icon" :size="14" aria-hidden="true" />{{ label }}</span>
    <span class="hl-kpi-value tabular">{{ value }}<small v-if="unit">{{ unit }}</small></span>
    <span class="hl-kpi-foot">
      <span v-if="delta !== undefined" class="hl-kpi-delta tabular" :class="deltaTone">{{ change(delta) }}</span>
      <Sparkline v-if="spark?.length" :values="spark" />
    </span>
  </component>
</template>

<style>
.hl-kpi { display: flex; flex-direction: column; gap: var(--sp-1); background: var(--surface); border: 1px solid var(--border);
  border-radius: var(--radius-card); padding: var(--sp-3) var(--sp-4); color: inherit; text-decoration: none; min-width: 0; }
a.hl-kpi:hover { border-color: var(--accent); }
.hl-kpi-label { display: flex; align-items: center; gap: 6px; color: var(--text-muted); font-size: var(--fs-13); }
.hl-kpi-value { font-size: var(--fs-28); font-weight: var(--fw-semibold); line-height: 1.1; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.hl-kpi-value small { font-size: var(--fs-13); color: var(--text-muted); font-weight: var(--fw-regular); margin-left: 4px; }
.hl-kpi-foot { display: flex; align-items: center; gap: var(--sp-2); min-height: 18px; }
.hl-kpi-delta { font-size: var(--fs-12); color: var(--text-muted); }
.hl-kpi-delta.ok { color: var(--ok); } .hl-kpi-delta.danger { color: var(--danger); }
@media (max-width: 560px) { .hl-kpi-value { font-size: var(--fs-20); } }
</style>
