<script setup lang="ts">
// Rail lateral de ícones, minimizado por padrão (D5); vira barra inferior no celular (§5.7).
// `link` permite usar NuxtLink/RouterLink; padrão é <a href>.
import { onMounted, ref, type Component } from 'vue'
import { icons } from '../../icons/icon-map'
import type { NavItem } from '../types'
const props = withDefaults(defineProps<{ items: NavItem[]; appName: string; appIcon?: Component; hubUrl?: string; link?: string | Component; defaultOpen?: boolean; storageKey?: string }>(), {
  link: 'a', defaultOpen: false, hubUrl: 'http://painel.local', storageKey: 'hl-rail-open',
})
const open = ref(props.defaultOpen)
onMounted(() => { const saved = localStorage.getItem(props.storageKey); if (saved !== null) open.value = saved === '1' })
function toggle() { open.value = !open.value; localStorage.setItem(props.storageKey, open.value ? '1' : '0') }
const linkProps = (to: string) => (props.link === 'a' ? { href: to } : { to })
</script>

<template>
  <nav class="hl-rail" :class="{ open }" :aria-label="`Navegação · ${appName}`">
    <div class="hl-rail-brand" :title="appName">
      <component :is="appIcon" v-if="appIcon" :size="20" aria-hidden="true" />
      <span v-else class="hl-rail-initial" aria-hidden="true">{{ appName.charAt(0) }}</span>
      <span class="hl-rail-text">{{ appName }}</span>
    </div>
    <component :is="link" v-for="item in items" :key="item.to" v-bind="linkProps(item.to)" class="hl-rail-item"
      :class="{ active: item.active }" :aria-current="item.active ? 'page' : undefined"
      :data-dica="open ? undefined : item.label" data-lado="direita" :aria-label="item.label">
      <component :is="item.icon" :size="20" :stroke-width="1.9" aria-hidden="true" />
      <span class="hl-rail-text">{{ item.label }}</span>
    </component>
    <span class="hl-rail-spacer" />
    <a :href="hubUrl" class="hl-rail-item hl-rail-hub" :data-dica="open ? undefined : 'Apps do homelab'" data-lado="direita" aria-label="Apps do homelab">
      <component :is="icons.apps" :size="20" aria-hidden="true" /><span class="hl-rail-text">Apps do homelab</span>
    </a>
    <button type="button" class="hl-rail-item hl-rail-toggle" :aria-label="open ? 'Recolher menu' : 'Expandir menu'"
      :data-dica="open ? undefined : 'Expandir menu'" data-lado="direita" :aria-expanded="open" @click="toggle">
      <component :is="open ? icons.railClose : icons.railOpen" :size="20" aria-hidden="true" /><span class="hl-rail-text">Recolher</span>
    </button>
  </nav>
</template>

<style>
.hl-rail { position: sticky; top: 0; height: 100dvh; width: var(--rail-w); flex: none; display: flex; flex-direction: column; gap: 2px;
  padding: var(--sp-2); background: var(--surface); border-right: 1px solid var(--border); transition: width var(--dur-fast); z-index: 20; }
.hl-rail.open { width: var(--rail-w-open); }
.hl-rail-brand { height: 40px; display: flex; align-items: center; gap: var(--sp-3); padding: 0 10px; margin-bottom: var(--sp-2); color: var(--accent); font-weight: var(--fw-semibold); }
.hl-rail-initial { width: 20px; text-align: center; font-size: var(--fs-16); }
.hl-rail-item { height: 40px; display: flex; align-items: center; gap: var(--sp-3); padding: 0 10px; border-radius: var(--radius-control);
  color: var(--text-muted); text-decoration: none; background: none; border: 0; cursor: pointer; width: 100%; }
.hl-rail-item:hover { background: var(--surface-2); color: var(--text); }
.hl-rail-item.active { background: var(--accent-soft); color: var(--accent); }
.hl-rail-text { white-space: nowrap; overflow: hidden; }
.hl-rail:not(.open) .hl-rail-text { display: none; }
.hl-rail-spacer { flex: 1; }
@media (max-width: 760px) {
  .hl-rail, .hl-rail.open { position: fixed; top: auto; bottom: 0; left: 0; right: 0; width: auto; height: var(--rail-w); flex-direction: row;
    justify-content: space-around; border-right: 0; border-top: 1px solid var(--border); padding: 0 var(--sp-1) env(safe-area-inset-bottom); }
  .hl-rail-brand, .hl-rail-spacer, .hl-rail-toggle, .hl-rail .hl-rail-text { display: none; }
  .hl-rail-item { width: auto; flex: 1; justify-content: center; height: 100%; }
}
</style>
