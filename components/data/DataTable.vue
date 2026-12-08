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
        <!-- div com papel de botão, não <button>: as células podem ter botões (ex.: ação da linha), e botão dentro de
             botão é HTML inválido — o navegador desmonta o aninhamento, a hidratação diverge e o toque vai para o cartão. -->
        <div class="hl-card-row" role="button" tabindex="0" @click="emit('select', r)"
          @keydown.enter.self.prevent="emit('select', r)" @keydown.space.self.prevent="emit('select', r)">
          <strong><slot :name="`cell-${primary!.key}`" :row="r" :value="val(r, primary!.key)">{{ val(r, primary!.key) }}</slot></strong>
          <span v-for="c in secondary" :key="c.key" class="field" :class="{ num: c.numeric }">
            <span class="muted">{{ c.label }}</span><slot :name="`cell-${c.key}`" :row="r" :value="val(r, c.key)">{{ val(r, c.key) }}</slot>
          </span>
        </div>
      </li>
    </ul>
    <EmptyState v-if="!rows.length" :text="emptyText" />
  </div>
</template>

