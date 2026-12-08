<script setup lang="ts">
// Desenha um widget a partir do JSON tipado da app (contracts/widget.schema.json). Sem iframe (D25).
// Tipo desconhecido: card simples com "abrir na app", sem quebrar o painel.
import { computed } from 'vue'
import Card from '../cards/Card.vue'
import KpiCard from '../cards/KpiCard.vue'
import BarList from '../charts/BarList.vue'
import ColumnChart from '../charts/ColumnChart.vue'
import Meter from '../charts/Meter.vue'
import EmptyState from '../data/EmptyState.vue'
import MediaPlayer from './MediaPlayer.vue'
import { icons } from '../../icons/icon-map'
import type { Widget } from './widget-types'
const props = defineProps<{ widget: Widget; appName?: string }>()
const KNOWN = ['kpi', 'timeseries', 'bar', 'list', 'alert', 'progress', 'table', 'media', 'link']
const known = computed(() => KNOWN.includes(props.widget.type))
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const w = computed<any>(() => props.widget)
const title = computed(() => (props.appName ? `${props.appName} · ${props.widget.title}` : props.widget.title))
</script>

<template>
  <KpiCard v-if="w.type === 'kpi'" :label="title" :value="w.data.value" :unit="w.data.unit" :delta="w.data.delta"
    :delta-good="w.data.delta_good" :spark="w.data.spark" :to="w.link" />
  <Card v-else :title="title" :to="w.link">
    <template v-if="!known">
      <EmptyState :icon="icons.open" text="Este widget precisa de uma versão mais nova do painel." compact />
    </template>
    <template v-else-if="w.type === 'timeseries'">
      <ColumnChart v-if="w.data.points.length" :items="w.data.points" :description="w.title" />
      <EmptyState v-else text="Sem dados no período" compact />
    </template>
    <BarList v-else-if="w.type === 'bar'" :items="w.data.items" />
    <ul v-else-if="w.type === 'list'" class="hl-widget-list">
      <li v-for="item in w.data.items" :key="item.id ?? item.label">
        <a v-if="item.link" :href="item.link">{{ item.label }}</a><span v-else>{{ item.label }}</span>
        <span class="muted tabular">{{ item.detail }}</span>
      </li>
      <li v-if="!w.data.items.length"><EmptyState text="Nada por aqui" compact /></li>
    </ul>
    <div v-else-if="w.type === 'alert'" class="hl-widget-alert" :class="w.data.severity">
      <strong class="tabular">{{ w.data.count }}</strong><span>{{ w.data.text }}</span>
    </div>
    <template v-else-if="w.type === 'progress'">
      <Meter v-for="m in w.data.items" :key="m.label" :label="m.label" :value="m.value" :text="m.text" />
    </template>
    <table v-else-if="w.type === 'table'" class="hl-widget-table">
      <thead><tr><th v-for="c in w.data.columns" :key="c.key" :class="{ num: c.numeric }">{{ c.label }}</th></tr></thead>
      <tbody><tr v-for="(row, i) in w.data.rows.slice(0, 10)" :key="i"><td v-for="c in w.data.columns" :key="c.key" :class="{ num: c.numeric }">{{ row[c.key] }}</td></tr></tbody>
    </table>
    <MediaPlayer v-else-if="w.type === 'media'" :items="w.data.items" />
    <a v-else-if="w.type === 'link'" class="hl-widget-link" :href="w.data.href">
      <component :is="icons.open" :size="18" aria-hidden="true" /><span>{{ w.data.text }}</span>
    </a>
  </Card>
</template>

<style>
.hl-widget-list { list-style: none; margin: 0; padding: 0; display: grid; gap: var(--sp-2); font-size: var(--fs-13); }
.hl-widget-list li { display: flex; justify-content: space-between; gap: var(--sp-3); }
.hl-widget-list a { color: var(--text); text-decoration: none; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.hl-widget-list a:hover { color: var(--accent); }
.hl-widget-alert { display: flex; align-items: baseline; gap: var(--sp-2); }
.hl-widget-alert strong { font-size: var(--fs-28); }
.hl-widget-alert.warn strong { color: var(--warn); } .hl-widget-alert.danger strong { color: var(--danger); } .hl-widget-alert.info strong { color: var(--info); }
.hl-widget-table { width: 100%; border-collapse: collapse; font-size: var(--fs-13); }
.hl-widget-table th { text-align: left; color: var(--text-muted); font-weight: var(--fw-medium); border-bottom: 1px solid var(--border); padding: 4px 6px; }
.hl-widget-table td { border-bottom: 1px solid var(--grid); padding: 4px 6px; }
.hl-widget-table .num { text-align: right; font-variant-numeric: tabular-nums; }
.hl-widget-link { display: flex; align-items: center; gap: var(--sp-2); padding: var(--sp-3); border-radius: var(--radius-control);
  background: var(--accent-soft); color: var(--accent); text-decoration: none; font-weight: var(--fw-semibold); }
.hl-widget-link:hover { background: var(--accent); color: var(--on-accent); }
</style>
