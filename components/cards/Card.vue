<script setup lang="ts">
// Cartão da home/hub: cabeçalho com ícone + título, link opcional para o detalhe (todo número leva ao detalhe).
import type { Component } from 'vue'
defineProps<{ title: string; icon?: Component; to?: string }>()
</script>

<template>
  <section class="hl-card">
    <header>
      <component :is="icon" v-if="icon" :size="15" aria-hidden="true" />
      <h3>{{ title }}</h3>
      <slot name="actions" />
      <a v-if="to" :href="to" class="hl-card-open" :aria-label="`Abrir ${title}`" :data-dica="`Abrir ${title}`">›</a>
    </header>
    <slot />
  </section>
</template>

<style>
.hl-card { background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius-card); padding: var(--sp-4);
  display: flex; flex-direction: column; gap: var(--sp-3); min-width: 0; }
.hl-card > header { display: flex; align-items: center; gap: var(--sp-2); color: var(--text-muted); min-height: 20px; }
.hl-card > header h3 { flex: 1; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.hl-card-open { color: var(--text-muted); text-decoration: none; font-size: 1.25rem; line-height: 1; padding: 0 4px; }
.hl-card-open:hover { color: var(--text); }
</style>
