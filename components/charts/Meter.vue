<script setup lang="ts">
// Barra de nível (estoque, uso de memória, cobertura). Faixas: normal < warnAt ≤ alerta < dangerAt ≤ crítico.
import { computed, type Component } from 'vue'
const props = withDefaults(defineProps<{ label: string; value: number; text: string; icon?: Component; warnAt?: number; dangerAt?: number; invert?: boolean }>(), { warnAt: 0.75, dangerAt: 0.9 })
const level = computed(() => {
  const v = props.invert ? 1 - props.value : props.value
  return v >= props.dangerAt ? 'danger' : v >= props.warnAt ? 'warn' : 'ok'
})
</script>

<template>
  <div class="hl-meter" role="meter" :aria-label="label" :aria-valuenow="Math.round(value * 100)" aria-valuemin="0" aria-valuemax="100" :aria-valuetext="text">
    <component :is="icon" v-if="icon" :size="16" aria-hidden="true" />
    <span v-else class="name">{{ label }}</span>
    <span class="track"><span class="fill" :class="level" :style="{ width: `${Math.min(1, Math.max(0, value)) * 100}%` }" /></span>
    <span class="value tabular">{{ text }}</span>
  </div>
</template>

<style>
.hl-meter { display: grid; grid-template-columns: auto 1fr auto; align-items: center; gap: var(--sp-3); color: var(--text-muted); font-size: var(--fs-13); }
.hl-meter .track { height: 8px; border-radius: 4px; background: var(--surface-2); overflow: hidden; }
.hl-meter .fill { display: block; height: 100%; min-width: 2px; border-radius: 0 4px 4px 0; }
.hl-meter .fill.ok { background: var(--ok); } .hl-meter .fill.warn { background: var(--warn); } .hl-meter .fill.danger { background: var(--danger); }
.hl-meter .value { text-align: right; min-width: 3ch; }
</style>
