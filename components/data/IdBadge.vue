<script setup lang="ts">
// ID `tag-xxxxxxxx` em monoespaçada, tag esmaecida, copiar com um clique. Nunca como título (§4.6).
import { computed, ref } from 'vue'
import { parseId } from '../../ids/ids'
const props = defineProps<{ id: string }>()
const parsed = computed(() => parseId(props.id))
const copied = ref(false)
async function copy() {
  try { await navigator.clipboard?.writeText(props.id) } catch { /* HTTP sem área de transferência: o texto continua selecionável */ }
  copied.value = true
  setTimeout(() => { copied.value = false }, 1200)
}
</script>

<template>
  <button type="button" class="hl-id" :data-dica="copied ? 'Copiado' : 'Copiar ID'" :aria-label="`Copiar ID ${id}`" @click="copy">
    <template v-if="parsed"><span class="tag">{{ parsed.tag }}-</span><span>{{ parsed.hash }}</span></template>
    <span v-else>{{ id }}</span>
  </button>
</template>

<style>
.hl-id { align-self: flex-start; width: fit-content; font-family: var(--font-mono); font-size: var(--fs-12); background: var(--surface-2); color: var(--text);
  border: 1px solid transparent; border-radius: var(--radius-control); padding: 1px 6px; cursor: copy; user-select: all; }
.hl-id:hover { border-color: var(--border); }
.hl-id .tag { color: var(--text-muted); }
</style>
