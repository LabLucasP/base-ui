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

