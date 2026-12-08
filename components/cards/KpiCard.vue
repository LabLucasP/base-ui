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

