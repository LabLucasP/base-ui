<script setup lang="ts">
// Estado com cor + texto (nunca só cor). O texto vem do dicionário de rótulos.
import { computed } from 'vue'
import { label } from '../../i18n/labels.pt-BR'
const props = withDefaults(defineProps<{ domain?: string; value: string; tone?: 'neutral' | 'ok' | 'warn' | 'danger' | 'info' | 'accent' }>(), { domain: 'status' })
const TONES: Record<string, string> = { ok: 'ok', active: 'ok', done: 'ok', completed: 'ok', degraded: 'warn', pending: 'warn', maintenance: 'info', running: 'info', queued: 'neutral', down: 'danger', failed: 'danger', archived: 'neutral' }
const tone = computed(() => props.tone ?? TONES[props.value] ?? 'neutral')
</script>

<template>
  <span class="hl-status" :class="tone"><span class="dot" aria-hidden="true" />{{ label(domain, value) }}</span>
</template>

