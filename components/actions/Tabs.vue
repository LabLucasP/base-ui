<script setup lang="ts">
// Abas de uma tela interna (ex.: Pendentes · Produtos · Alternativas), com contador opcional. v-model = id da aba.
import type { TabItem } from '../types'
defineProps<{ tabs: TabItem[]; label: string }>()
const model = defineModel<string>({ required: true })
function key(e: KeyboardEvent, tabs: TabItem[]) {
  const i = tabs.findIndex((t) => t.id === model.value)
  const next = e.key === 'ArrowRight' ? (i + 1) % tabs.length : e.key === 'ArrowLeft' ? (i - 1 + tabs.length) % tabs.length : -1
  if (next >= 0) { model.value = tabs[next]!.id; e.preventDefault() }
}
</script>

<template>
  <div class="hl-tabs" role="tablist" :aria-label="label" @keydown="key($event, tabs)">
    <button v-for="t in tabs" :key="t.id" type="button" role="tab" :aria-selected="model === t.id" :tabindex="model === t.id ? 0 : -1"
      :class="{ active: model === t.id }" @click="model = t.id">
      <component :is="t.icon" v-if="t.icon" :size="15" aria-hidden="true" />{{ t.label }}<span v-if="t.count !== undefined" class="count tabular">{{ t.count }}</span>
    </button>
  </div>
</template>
