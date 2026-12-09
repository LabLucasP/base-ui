<script setup lang="ts">
// Detalhe de um item num diálogo grande e centralizado (§5.3; substitui o Drawer lateral como padrão de detalhe).
// Mesmos props e slots do Drawer. Fecha com Esc, com o X e clicando fora; trava a rolagem da página enquanto aberto.
// No celular ocupa a tela inteira.
// `height` (ex.: '86vh') fixa a altura: o diálogo não muda de tamanho ao trocar de aba. O slot `tabs` fica fixo entre
// o título e o corpo (só o corpo rola), para abas que trocam o conteúdo inteiro do detalhe.
import { onBeforeUnmount, onMounted, watch, nextTick, ref } from 'vue'
import { icons } from '../../icons/icon-map'
import IconButton from './IconButton.vue'
const props = withDefaults(defineProps<{ open: boolean; title: string; subtitle?: string; width?: string; height?: string }>(), { width: '1040px' })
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
      <section ref="panel" class="hl-detail" role="dialog" aria-modal="true" :aria-label="title" tabindex="-1"
        :class="{ fixed: !!height }" :style="{ '--detail-w': width, '--detail-h': height }">
        <header>
          <div class="titles"><h2>{{ title }}</h2><p v-if="subtitle" class="muted">{{ subtitle }}</p></div>
          <slot name="actions" />
          <IconButton :icon="icons.close" label="Fechar" variant="ghost" tooltip-side="baixo-esquerda" @click="emit('close')" />
        </header>
        <div v-if="$slots.tabs" class="hl-detail-tabs"><slot name="tabs" /></div>
        <div class="body"><slot /></div>
      </section>
    </div>
  </Teleport>
</template>
