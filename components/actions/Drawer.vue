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
        <IconButton :icon="icons.close" label="Fechar" variant="ghost" tooltip-side="baixo-esquerda" @click="emit('close')" />
      </header>
      <div class="body"><slot /></div>
    </aside>
  </Teleport>
</template>

