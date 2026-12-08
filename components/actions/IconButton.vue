<script setup lang="ts">
// Botão só com ícone. `label` é obrigatório: vira aria-label e a dica em hover/foco (§5.1, regra 3).
import type { Component } from 'vue'
const props = withDefaults(defineProps<{
  icon: Component
  label: string
  variant?: 'neutral' | 'primary' | 'danger' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  tooltipSide?: 'cima' | 'baixo' | 'direita'
  active?: boolean
  busy?: boolean
  disabled?: boolean
  type?: 'button' | 'submit'
}>(), { variant: 'neutral', size: 'md', tooltipSide: 'cima', type: 'button' })
const iconPx = { sm: 14, md: 18, lg: 24 }[props.size]
</script>

<template>
  <button
    class="hl-icon-button" :class="[variant, size, { active, busy }]" :type="type"
    :aria-label="label" :data-dica="label" :data-lado="tooltipSide"
    :aria-pressed="active === undefined ? undefined : active" :aria-busy="busy || undefined" :disabled="disabled || busy"
  >
    <component :is="icon" :size="iconPx" :stroke-width="1.9" aria-hidden="true" :class="{ 'hl-spin': busy }" />
  </button>
</template>

<style>
.hl-icon-button {
  width: var(--control-h); height: var(--control-h); display: inline-grid; place-items: center; flex: none; padding: 0;
  border: 1px solid var(--border); border-radius: var(--radius-control); background: var(--surface); color: var(--text);
  cursor: pointer; transition: background var(--dur-fast), border-color var(--dur-fast), color var(--dur-fast);
}
.hl-icon-button:hover:not(:disabled) { background: var(--surface-2); }
.hl-icon-button.sm { width: 28px; height: 28px; }
.hl-icon-button.lg { width: 48px; height: 48px; border-radius: var(--radius-card); }
.hl-icon-button.primary { background: var(--accent); border-color: var(--accent); color: var(--on-accent); }
.hl-icon-button.primary:hover:not(:disabled) { background: var(--accent-strong); border-color: var(--accent-strong); }
.hl-icon-button.danger { color: var(--danger); }
.hl-icon-button.danger:hover:not(:disabled) { background: var(--danger-soft); border-color: var(--danger); }
.hl-icon-button.ghost { background: transparent; border-color: transparent; color: var(--text-muted); }
.hl-icon-button.ghost:hover:not(:disabled) { color: var(--text); background: var(--surface-2); }
.hl-icon-button.active { background: var(--accent-soft); border-color: var(--accent); color: var(--accent); }
.hl-icon-button:disabled { opacity: .45; cursor: default; }
.hl-spin { animation: hl-spin 1s linear infinite; }
@keyframes hl-spin { to { transform: rotate(360deg); } }
</style>
