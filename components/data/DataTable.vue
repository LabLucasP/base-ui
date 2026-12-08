<script setup lang="ts" generic="Row extends object">
// Tabela densa com ordenação; no celular vira lista de cartões (V6, VG1, VG4: nada estoura a largura).
// Clique na linha emite `select` (abre o Drawer). Célula customizável por slot `cell-<key>`.
import { computed, ref } from 'vue'
import { icons } from '../../icons/icon-map'
import EmptyState from './EmptyState.vue'
import type { Column } from '../types'
const props = withDefaults(defineProps<{ columns: Column[]; rows: Row[]; rowKey: string; selectedKey?: string | null; emptyText?: string; initialSort?: { key: string; dir: 'asc' | 'desc' } }>(), { emptyText: 'Nenhum registro', selectedKey: null })
const emit = defineEmits<{ select: [row: Row] }>()
const sort = ref(props.initialSort ?? null)
const sorted = computed(() => {
  if (!sort.value) return props.rows
  const { key, dir } = sort.value, f = dir === 'asc' ? 1 : -1
  return [...props.rows].sort((a, b) => {
    const x = (a as Record<string, unknown>)[key], y = (b as Record<string, unknown>)[key]
    if (x === y) return 0
    if (x === null || x === undefined) return 1
    if (y === null || y === undefined) return -1
    return (typeof x === 'number' && typeof y === 'number' ? x - y : String(x).localeCompare(String(y), 'pt-BR')) * f
  })
})
function toggleSort(c: Column) {
  if (!c.sortable) return
  sort.value = sort.value?.key === c.key ? { key: c.key, dir: sort.value.dir === 'asc' ? 'desc' : 'asc' } : { key: c.key, dir: c.numeric ? 'desc' : 'asc' }
}
const ariaSort = (c: Column) => (sort.value?.key !== c.key ? undefined : sort.value.dir === 'asc' ? 'ascending' : 'descending')
const primary = computed(() => props.columns.find((c) => c.primary) ?? props.columns[0])
const secondary = computed(() => props.columns.filter((c) => c !== primary.value && !c.hideOnMobile))
const val = (r: Row, key: string) => (r as Record<string, unknown>)[key]
const keyOf = (r: Row) => String(val(r, props.rowKey))
</script>

<template>
  <div class="hl-table">
    <table v-if="rows.length">
      <thead>
        <tr>
          <th v-for="c in columns" :key="c.key" :class="{ num: c.numeric, sortable: c.sortable }" :style="c.width ? { width: c.width } : undefined" :aria-sort="ariaSort(c)" scope="col">
            <button v-if="c.sortable" type="button" @click="toggleSort(c)">
              {{ c.label }}
              <component :is="sort?.key === c.key && sort.dir === 'asc' ? icons.sortAsc : icons.sortDesc" v-if="sort?.key === c.key" :size="13" aria-hidden="true" />
            </button>
            <template v-else>{{ c.label }}</template>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="r in sorted" :key="keyOf(r)" :class="{ selected: selectedKey === keyOf(r) }" tabindex="0"
          @click="emit('select', r)" @keydown.enter="emit('select', r)">
          <td v-for="c in columns" :key="c.key" :class="{ num: c.numeric }"><slot :name="`cell-${c.key}`" :row="r" :value="val(r, c.key)">{{ val(r, c.key) }}</slot></td>
        </tr>
      </tbody>
    </table>
    <ul v-if="rows.length" class="hl-table-cards">
      <li v-for="r in sorted" :key="keyOf(r)" :class="{ selected: selectedKey === keyOf(r) }">
        <button type="button" @click="emit('select', r)">
          <strong><slot :name="`cell-${primary!.key}`" :row="r" :value="val(r, primary!.key)">{{ val(r, primary!.key) }}</slot></strong>
          <span v-for="c in secondary" :key="c.key" class="field" :class="{ num: c.numeric }">
            <span class="muted">{{ c.label }}</span><slot :name="`cell-${c.key}`" :row="r" :value="val(r, c.key)">{{ val(r, c.key) }}</slot>
          </span>
        </button>
      </li>
    </ul>
    <EmptyState v-if="!rows.length" :text="emptyText" />
  </div>
</template>

<style>
.hl-table { background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius-card); overflow: hidden; }
.hl-table table { width: 100%; border-collapse: collapse; font-size: var(--fs-13); }
.hl-table th { text-align: left; font-weight: var(--fw-medium); color: var(--text-muted); background: var(--surface-2); padding: 8px 12px; white-space: nowrap; }
.hl-table th button { all: unset; cursor: pointer; display: inline-flex; align-items: center; gap: 4px; }
.hl-table th button:focus-visible { outline: 2px solid var(--accent); }
.hl-table td { padding: 8px 12px; border-top: 1px solid var(--grid); }
.hl-table .num { text-align: right; font-variant-numeric: tabular-nums; }
.hl-table th.num button { flex-direction: row-reverse; }
.hl-table tbody tr { cursor: pointer; }
.hl-table tbody tr:hover { background: var(--surface-2); }
.hl-table tbody tr.selected { background: var(--accent-soft); }
.hl-table tbody tr:focus-visible { outline: 2px solid var(--accent); outline-offset: -2px; }
.hl-table-cards { display: none; list-style: none; margin: 0; padding: 0; }
@media (max-width: 760px) {
  .hl-table table { display: none; }
  .hl-table-cards { display: block; }
  .hl-table-cards li + li { border-top: 1px solid var(--grid); }
  .hl-table-cards button { all: unset; box-sizing: border-box; width: 100%; display: grid; grid-template-columns: 1fr 1fr; gap: 4px var(--sp-3); padding: var(--sp-3); cursor: pointer; overflow-wrap: anywhere; }
  .hl-table-cards strong { grid-column: 1 / -1; }
  .hl-table-cards .field { display: grid; font-size: var(--fs-13); min-width: 0; }
  .hl-table-cards .field .muted { font-size: var(--fs-12); }
  .hl-table-cards .field.num { text-align: left; } /* no cartão, número alinhado à esquerda (à direita parecia centralizado) */
  .hl-table-cards li.selected { background: var(--accent-soft); }
}
</style>
