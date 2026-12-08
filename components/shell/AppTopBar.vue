<script setup lang="ts">
// Barra superior compacta: título (≤ 20 px), filtros/ações em ícones no slot. Nada de eyebrow + h1 gigante (V1).
import type { Component } from 'vue'
defineProps<{ title: string; icon?: Component }>()
</script>

<template>
  <header class="hl-topbar">
    <slot name="leading" />
    <component :is="icon" v-if="icon" :size="18" class="muted" aria-hidden="true" />
    <h1>{{ title }}</h1>
    <div v-if="$slots.filters" class="hl-topbar-filters"><slot name="filters" /></div>
    <span class="hl-spacer" />
    <div class="hl-topbar-actions"><slot /></div>
  </header>
</template>

<style>
.hl-topbar { position: sticky; top: 0; z-index: 10; min-height: var(--topbar-h); display: flex; align-items: center; gap: var(--sp-3);
  padding: var(--sp-2) var(--sp-6); background: color-mix(in srgb, var(--bg) 88%, transparent); backdrop-filter: blur(6px); border-bottom: 1px solid var(--border); }
.hl-topbar h1 { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; min-width: 6ch; flex: 0 1 auto; }
.hl-topbar-filters { display: flex; align-items: center; gap: var(--sp-2); min-width: 0; }
.hl-topbar-actions { display: flex; align-items: center; gap: var(--sp-2); flex: none; }
@media (max-width: 760px) {
  .hl-topbar { padding: var(--sp-2) var(--sp-3); gap: var(--sp-2); flex-wrap: wrap; }
  /* filtros descem para uma segunda linha: o título nunca some (V1) */
  .hl-topbar-filters { order: 10; flex-basis: 100%; }
  .hl-topbar-filters > * { flex: 1; min-width: 0; }
}
</style>
