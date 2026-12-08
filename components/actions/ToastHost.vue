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

