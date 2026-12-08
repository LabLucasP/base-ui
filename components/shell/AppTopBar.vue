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

