<script setup lang="ts">
import { toastState, dismissToast } from '../../composables/useToast'
async function undo(id: number, fn?: () => void | Promise<void>) { dismissToast(id); await fn?.() }
</script>

<template>
  <div class="hl-toasts" role="status" aria-live="polite">
    <div v-for="t in toastState.items" :key="t.id" class="hl-toast" :class="t.tone">
      <span>{{ t.text }}</span>
      <button v-if="t.undo" type="button" class="hl-toast-undo" @click="undo(t.id, t.undo)">Desfazer</button>
    </div>
  </div>
</template>

<style>
.hl-toasts { position: fixed; right: var(--sp-4); bottom: var(--sp-4); display: grid; gap: var(--sp-2); z-index: var(--z-toast); max-width: min(440px, calc(100% - 32px)); }
.hl-toast { display: flex; gap: var(--sp-3); align-items: center; background: var(--surface); border: 1px solid var(--border);
  border-left: 3px solid var(--accent); border-radius: var(--radius-card); padding: var(--sp-3) var(--sp-4); box-shadow: var(--shadow); }
.hl-toast.ok { border-left-color: var(--ok); }
.hl-toast.danger { border-left-color: var(--danger); }
.hl-toast-undo { margin-left: auto; background: none; border: 0; color: var(--accent); font-weight: var(--fw-semibold); cursor: pointer; }
@media (max-width: 760px) { .hl-toasts { left: var(--sp-3); right: var(--sp-3); bottom: calc(var(--rail-w) + var(--sp-3)); max-width: none; } }
</style>
