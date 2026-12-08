<script setup lang="ts">
// Rail lateral de ícones, minimizado por padrão (D5); vira barra inferior no celular (§5.7).
// `link`: o COMPONENTE de navegação da app (NuxtLink ou RouterLink importado), nunca o nome em texto.
// Endereços externos (http…) sempre usam <a href>.
import { computed, onMounted, ref, type Component } from 'vue'
import { icons } from '../../icons/icon-map'
import { useTheme, THEME_LABELS } from '../../composables/useTheme'
import type { NavItem } from '../types'
const props = withDefaults(defineProps<{ items: NavItem[]; appName: string; appIcon?: Component; hubUrl?: string; link?: string | Component; defaultOpen?: boolean; storageKey?: string }>(), {
  link: 'a', defaultOpen: false, storageKey: 'hl-rail-open',
})
const open = ref(props.defaultOpen)
onMounted(() => { const saved = localStorage.getItem(props.storageKey); if (saved !== null) open.value = saved === '1' })
function toggle() { open.value = !open.value; localStorage.setItem(props.storageKey, open.value ? '1' : '0') }
const external = (to: string) => /^[a-z]+:\/\//i.test(to)
const tagFor = (to: string) => (external(to) || typeof props.link === 'string' ? 'a' : props.link)
const linkProps = (to: string) => (tagFor(to) === 'a' ? { href: to } : { to })
if (typeof props.link === 'string' && props.link !== 'a') {
  console.warn(`[base-ui] AppRail: passe o componente (ex.: NuxtLink importado de '#components'), não o texto "${props.link}". Usando <a>.`)
}
// Tema deste aparelho: atalho que alterna sistema → claro → escuro (a escolha completa fica no ThemePicker).
const { theme, cycleTheme } = useTheme()
const themeLabel = computed(() => `Tema: ${THEME_LABELS[theme.value].toLowerCase()}`)
const themeIcon = computed(() => theme.value === 'claro' ? icons.themeLight : theme.value === 'escuro' ? icons.themeDark : icons.themeSystem)
</script>

<template>
  <nav class="hl-rail" :class="{ open }" :aria-label="`Navegação · ${appName}`">
    <div class="hl-rail-brand" :title="appName">
      <component :is="appIcon" v-if="appIcon" :size="20" aria-hidden="true" />
      <span v-else class="hl-rail-initial" aria-hidden="true">{{ appName.charAt(0) }}</span>
      <span class="hl-rail-text">{{ appName }}</span>
    </div>
    <component :is="tagFor(item.to)" v-for="item in items" :key="item.to" v-bind="linkProps(item.to)" class="hl-rail-item"
      :class="{ active: item.active }" :aria-current="item.active ? 'page' : undefined"
      :data-dica="open ? undefined : item.label" data-lado="direita" :aria-label="item.label">
      <component :is="item.icon" :size="20" :stroke-width="1.9" aria-hidden="true" />
      <span class="hl-rail-text">{{ item.label }}</span>
    </component>
    <span class="hl-rail-spacer" />
    <a v-if="hubUrl" :href="hubUrl" class="hl-rail-item hl-rail-hub" :data-dica="open ? undefined : 'Apps do homelab'" data-lado="direita" aria-label="Apps do homelab">
      <component :is="icons.apps" :size="20" aria-hidden="true" /><span class="hl-rail-text">Apps do homelab</span>
    </a>
    <button type="button" class="hl-rail-item hl-rail-theme" :aria-label="themeLabel" :data-dica="open ? undefined : themeLabel" data-lado="direita" @click="cycleTheme">
      <component :is="themeIcon" :size="20" aria-hidden="true" /><span class="hl-rail-text">{{ themeLabel }}</span>
    </button>
    <button type="button" class="hl-rail-item hl-rail-toggle" :aria-label="open ? 'Recolher menu' : 'Expandir menu'"
      :data-dica="open ? undefined : 'Expandir menu'" data-lado="direita" :aria-expanded="open" @click="toggle">
      <component :is="open ? icons.railClose : icons.railOpen" :size="20" aria-hidden="true" /><span class="hl-rail-text">Recolher</span>
    </button>
  </nav>
</template>

