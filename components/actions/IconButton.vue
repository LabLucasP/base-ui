<script setup lang="ts">
// Botão só com ícone. `label` é obrigatório: vira aria-label e a dica em hover/foco (§5.1, regra 3).
import { ref, type Component } from 'vue'
const props = withDefaults(defineProps<{
  icon: Component
  label: string
  variant?: 'neutral' | 'primary' | 'danger' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  tooltipSide?: 'cima' | 'baixo' | 'direita' | 'baixo-esquerda'
  active?: boolean
  busy?: boolean
  disabled?: boolean
  type?: 'button' | 'submit'
}>(), { variant: 'neutral', size: 'md', tooltipSide: 'cima', type: 'button' })
const iconPx = { sm: 14, md: 18, lg: 24 }[props.size]
// Dica centralizada sairia da tela perto das bordas: alinha pelo lado do botão (estimativa pela largura do texto).
const edge = ref<'inicio' | 'fim' | undefined>()
function measure(e: Event) {
  if (props.tooltipSide !== 'cima' && props.tooltipSide !== 'baixo') return
  const r = (e.currentTarget as HTMLElement).getBoundingClientRect()
  const half = Math.min(props.label.length * 7 + 16, 320) / 2 - r.width / 2
  const vw = document.documentElement.clientWidth
  edge.value = r.right + half > vw - 8 ? 'fim' : r.left - half < 8 ? 'inicio' : undefined
}
</script>

<template>
  <button
    class="hl-icon-button" :class="[variant, size, { active, busy }]" :type="type"
    :aria-label="label" :data-dica="label" :data-lado="tooltipSide" :data-dica-borda="edge"
    @pointerenter="measure" @focus="measure"
    :aria-pressed="active === undefined ? undefined : active" :aria-busy="busy || undefined" :disabled="disabled || busy"
  >
    <component :is="icon" :size="iconPx" :stroke-width="1.9" aria-hidden="true" :class="{ 'hl-spin': busy }" />
  </button>
</template>

