<script setup lang="ts">
// Painel vazio: ícone + uma frase + ação opcional. Nunca um KPI "R$ 0,00" por falta de cadastro (V3).
import type { Component } from 'vue'
withDefaults(defineProps<{ icon?: Component; text: string; compact?: boolean }>(), { compact: false })
</script>

<template>
  <div class="hl-empty" :class="{ compact }">
    <component :is="icon" v-if="icon" :size="compact ? 16 : 22" aria-hidden="true" />
    <span>{{ text }}</span>
    <slot />
  </div>
</template>

<style>
.hl-empty { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: var(--sp-2);
  color: var(--text-muted); text-align: center; padding: var(--sp-6) var(--sp-4); }
.hl-empty.compact { flex-direction: row; padding: var(--sp-2) 0; justify-content: flex-start; text-align: left; font-size: var(--fs-13); }
</style>
