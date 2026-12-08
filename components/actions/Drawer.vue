<script setup lang="ts">
// Detalhe lateral do item selecionado (§5.3). Fecha com Esc, com o X e clicando fora. No celular ocupa a tela.
import { onBeforeUnmount, onMounted, watch, nextTick, ref } from 'vue'
import { icons } from '../../icons/icon-map'
import IconButton from './IconButton.vue'
const props = withDefaults(defineProps<{ open: boolean; title: string; subtitle?: string; width?: string }>(), { width: '520px' })
const emit = defineEmits<{ close: [] }>()
const panel = ref<HTMLElement | null>(null)
const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape' && props.open) emit('close') }
onMounted(() => window.addEventListener('keydown', onKey))
onBeforeUnmount(() => window.removeEventListener('keydown', onKey))
watch(() => props.open, async (v) => { if (v) { await nextTick(); panel.value?.focus() } })
</script>

<template>
  <Teleport to="body">
    <div v-if="open" class="hl-drawer-bg" @click="emit('close')" />
    <aside v-if="open" ref="panel" class="hl-drawer" role="dialog" aria-modal="true" :aria-label="title" tabindex="-1" :style="{ '--drawer-w': width }">
      <header>
        <div class="titles"><h2>{{ title }}</h2><p v-if="subtitle" class="muted">{{ subtitle }}</p></div>
        <slot name="actions" />
        <IconButton :icon="icons.close" label="Fechar" variant="ghost" tooltip-side="baixo" @click="emit('close')" />
      </header>
      <div class="body"><slot /></div>
    </aside>
  </Teleport>
</template>

<style>
.hl-drawer-bg { position: fixed; inset: 0; background: var(--overlay); z-index: var(--z-drawer); }
.hl-drawer { position: fixed; top: 0; right: 0; bottom: 0; width: min(var(--drawer-w), 100vw); z-index: calc(var(--z-drawer) + 1);
  background: var(--surface); border-left: 1px solid var(--border); box-shadow: var(--shadow); display: flex; flex-direction: column; outline: none; }
.hl-drawer > header { display: flex; align-items: flex-start; gap: var(--sp-2); padding: var(--sp-4); border-bottom: 1px solid var(--border); }
.hl-drawer .titles { flex: 1; min-width: 0; }
.hl-drawer .titles h2 { overflow-wrap: anywhere; }
.hl-drawer .titles p { font-size: var(--fs-13); margin-top: 2px; }
.hl-drawer .body { flex: 1; overflow: auto; padding: var(--sp-4); display: flex; flex-direction: column; gap: var(--sp-4); }
@media (max-width: 760px) { .hl-drawer { border-left: 0; } }
</style>
