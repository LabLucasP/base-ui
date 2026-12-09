<script setup lang="ts">
// Botão grande de navegação (ex.: categorias antes da lista): ícone, título e contagem. Use dentro de `.hl-tiles`.
// Ícone: componente (`icon`) ou SVG em texto (`iconSvg`), desenhado como máscara — pega a cor do tema e nenhum
// script ou estilo do SVG roda. O SVG deve ser monocromático (traço/preenchimento opaco sobre fundo transparente).
// `to` + `link` (NuxtLink/RouterLink importado) navega; sem `to`, é um botão (evento `click`).
import { computed, type Component } from 'vue'
const props = withDefaults(defineProps<{ title: string; to?: string; count?: number | string; hint?: string; icon?: Component; iconSvg?: string | null; link?: string | Component }>(), { link: 'a' })
const emit = defineEmits<{ click: [e: MouseEvent] }>()
const tag = computed(() => (!props.to ? 'button' : typeof props.link === 'string' ? 'a' : props.link))
const attrs = computed(() => (!props.to ? { type: 'button' } : tag.value === 'a' ? { href: props.to } : { to: props.to }))
const mask = computed(() => (props.iconSvg ? { '--tile-icon': `url("data:image/svg+xml,${encodeURIComponent(props.iconSvg)}")` } : undefined))
</script>

<template>
  <component :is="tag" v-bind="attrs" class="hl-tile" @click="emit('click', $event)">
    <span v-if="iconSvg || icon" class="hl-tile-icon" aria-hidden="true">
      <span v-if="iconSvg" class="hl-tile-mask" :style="mask" />
      <component :is="icon" v-else :size="32" :stroke-width="1.6" />
    </span>
    <span class="hl-tile-title">{{ title }}</span>
    <span v-if="count !== undefined || hint" class="hl-tile-meta"><span v-if="count !== undefined" class="tabular">{{ count }}</span>{{ count !== undefined && hint ? ' ' : '' }}{{ hint }}</span>
  </component>
</template>
