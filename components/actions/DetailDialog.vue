<script setup lang="ts">
// Detalhe de um item num diálogo grande e centralizado (§5.3; substitui o Drawer lateral como padrão de detalhe).
// Mesmos props e slots do Drawer. Fecha com Esc, com o X e clicando fora; trava a rolagem da página enquanto aberto.
// No celular ocupa a tela inteira.
import { onBeforeUnmount, onMounted, watch, nextTick, ref } from 'vue'
import { icons } from '../../icons/icon-map'
import IconButton from './IconButton.vue'
const props = withDefaults(defineProps<{ open: boolean; title: string; subtitle?: string; width?: string }>(), { width: '1040px' })
const emit = defineEmits<{ close: [] }>()
const panel = ref<HTMLElement | null>(null)
let previousFocus: HTMLElement | null = null
const onKey = (e: KeyboardEvent) => {
  // Esc com um diálogo nativo (confirmação) aberto por cima fecha só ele.
  if (e.key === 'Escape' && props.open && !document.querySelector('dialog[open]')) emit('close')
}
function lock(v: boolean) {
  if (typeof document === 'undefined') return
  document.documentElement.classList.toggle('hl-scroll-lock', v)
}
onMounted(() => { window.addEventListener('keydown', onKey); if (props.open) lock(true) })
onBeforeUnmount(() => { window.removeEventListener('keydown', onKey); lock(false) })
watch(() => props.open, async (v) => {
  lock(v)
  if (v) { previousFocus = document.activeElement as HTMLElement | null; await nextTick(); panel.value?.focus() }
  else previousFocus?.focus?.()
})
</script>

<template>
  <Teleport to="body">
    <div v-if="open" class="hl-detail-bg" @click.self="emit('close')">
      <section ref="panel" class="hl-detail" role="dialog" aria-modal="true" :aria-label="title" tabindex="-1" :style="{ '--detail-w': width }">
        <header>
          <div class="titles"><h2>{{ title }}</h2><p v-if="subtitle" class="muted">{{ subtitle }}</p></div>
          <slot name="actions" />
          <IconButton :icon="icons.close" label="Fechar" variant="ghost" tooltip-side="baixo-esquerda" @click="emit('close')" />
        </header>
        <div class="body"><slot /></div>
      </section>
    </div>
  </Teleport>
</template>
