<script setup lang="ts">
// Uma instância por app (o AppShell já inclui). Use confirmAction() de useConfirm.
import { nextTick, ref, watch } from 'vue'
import { confirmState, answerConfirm } from '../../composables/useConfirm'
const dialog = ref<HTMLDialogElement | null>(null)
watch(() => confirmState.current, async (req) => {
  await nextTick()
  if (req && !dialog.value?.open) dialog.value?.showModal?.()
  if (!req && dialog.value?.open) dialog.value.close()
})
</script>

<template>
  <dialog ref="dialog" class="hl-dialog" @cancel.prevent="answerConfirm(false)">
    <template v-if="confirmState.current">
      <h2>{{ confirmState.current.title }}</h2>
      <p v-if="confirmState.current.text" class="muted">{{ confirmState.current.text }}</p>
      <menu>
        <button type="button" class="hl-button" @click="answerConfirm(false)">Cancelar</button>
        <button type="button" class="hl-button" :class="confirmState.current.danger ? 'danger' : 'primary'" @click="answerConfirm(true)">
          {{ confirmState.current.confirmLabel ?? 'Confirmar' }}
        </button>
      </menu>
    </template>
  </dialog>
</template>

<style>
.hl-dialog { background: var(--surface); color: var(--text); border: 1px solid var(--border); border-radius: var(--radius-card);
  padding: var(--sp-6); width: min(400px, calc(100% - 32px)); box-shadow: var(--shadow); }
.hl-dialog::backdrop { background: var(--overlay); }
.hl-dialog h2 { margin-bottom: var(--sp-2); }
.hl-dialog menu { display: flex; justify-content: flex-end; gap: var(--sp-2); padding: 0; margin: var(--sp-6) 0 0; }
/* Botão com texto: só para a ação primária de formulário/diálogo (§5.1). */
.hl-button { min-height: var(--control-h); padding: 0 var(--sp-4); border-radius: var(--radius-control); border: 1px solid var(--border);
  background: var(--surface); color: var(--text); font-weight: var(--fw-semibold); cursor: pointer; }
.hl-button:hover { background: var(--surface-2); }
.hl-button.primary { background: var(--accent); border-color: var(--accent); color: var(--on-accent); }
.hl-button.primary:hover { background: var(--accent-strong); }
.hl-button.danger { background: var(--danger); border-color: var(--danger); color: var(--surface); }
</style>
