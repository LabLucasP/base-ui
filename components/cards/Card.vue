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

