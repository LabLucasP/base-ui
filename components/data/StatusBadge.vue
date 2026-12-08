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

<style>
.hl-status { display: inline-flex; align-items: center; gap: 6px; padding: 2px 8px; border-radius: var(--radius-pill);
  font-size: var(--fs-12); background: var(--surface-2); color: var(--text-muted); white-space: nowrap; }
.hl-status .dot { width: 7px; height: 7px; border-radius: 50%; background: currentColor; }
.hl-status.ok { background: var(--ok-soft); color: var(--ok); }
.hl-status.warn { background: var(--warn-soft); color: var(--warn); }
.hl-status.danger { background: var(--danger-soft); color: var(--danger); }
.hl-status.info { background: var(--info-soft); color: var(--info); }
.hl-status.accent { background: var(--accent-soft); color: var(--accent); }
</style>
