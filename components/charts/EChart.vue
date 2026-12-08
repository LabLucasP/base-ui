<script setup lang="ts">
// Gráfico ECharts (D6) para telas de análise: cores e fontes vêm das variáveis do perfil ativo (--chart-*, --text…).
// O ECharts é carregado só no navegador; a app precisa ter `echarts` instalado (dependência opcional do pacote).
import { onBeforeUnmount, onMounted, ref, shallowRef, watch } from 'vue'
const props = withDefaults(defineProps<{ option: Record<string, unknown>; height?: number; description: string }>(), { height: 320 })
const emit = defineEmits<{ select: [params: { name: string; seriesName?: string; value: unknown; dataIndex: number }] }>()
const el = ref<HTMLElement | null>(null)
const chart = shallowRef<{ setOption: (o: unknown, notMerge?: boolean) => void; resize: () => void; dispose: () => void; on: (e: string, f: (p: any) => void) => void } | null>(null)
let observer: ResizeObserver | undefined
let attrObserver: MutationObserver | undefined
let media: MediaQueryList | undefined
let stopMedia: (() => void) | undefined

function themed(option: Record<string, unknown>) {
  const css = getComputedStyle(document.documentElement)
  const v = (n: string) => css.getPropertyValue(n).trim()
  const axis = { axisLine: { lineStyle: { color: v('--grid') } }, axisLabel: { color: v('--text-muted') }, splitLine: { lineStyle: { color: v('--grid') } } }
  const base: Record<string, unknown> = {
    color: Array.from({ length: 8 }, (_, i) => v(`--chart-${i + 1}`)),
    textStyle: { fontFamily: v('--font-sans'), color: v('--text') },
    tooltip: { backgroundColor: v('--tooltip-bg'), textStyle: { color: v('--tooltip-text') }, borderWidth: 0 },
    legend: { textStyle: { color: v('--text-muted') } },
    grid: { left: 8, right: 16, top: 24, bottom: 8, containLabel: true },
  }
  // Mescla por chave: o option da tela acrescenta ao tema sem apagar as cores (ex.: legend: { top: 0 }).
  const merged: Record<string, unknown> = { ...base }
  for (const [k, value] of Object.entries(option)) {
    const b = base[k]
    merged[k] = b && typeof b === 'object' && value && typeof value === 'object' && !Array.isArray(value) ? { ...(b as object), ...(value as object) } : value
  }
  if (option.xAxis) merged.xAxis = { ...axis, ...(option.xAxis as object) }
  if (option.yAxis) merged.yAxis = { ...axis, ...(option.yAxis as object) }
  return merged
}

onMounted(async () => {
  const echarts = await import('echarts')
  if (!el.value) return
  const instance = echarts.init(el.value, undefined, { renderer: 'svg' })
  instance.setOption(themed(props.option) as never)
  instance.on('click', (p) => emit('select', p as never))
  chart.value = instance as never
  observer = new ResizeObserver(() => chart.value?.resize())
  observer.observe(el.value)
  // Tema ou perfil trocados (data-tema/data-perfil no <html> ou o sistema): refaz as cores.
  const rethemed = () => chart.value?.setOption(themed(props.option), true)
  attrObserver = new MutationObserver(rethemed)
  attrObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['data-tema', 'data-perfil'] })
  media = window.matchMedia('(prefers-color-scheme: dark)'); media.addEventListener('change', rethemed)
  stopMedia = () => media?.removeEventListener('change', rethemed)
})
watch(() => props.option, (o) => chart.value?.setOption(themed(o), true), { deep: true })
onBeforeUnmount(() => { observer?.disconnect(); attrObserver?.disconnect(); stopMedia?.(); chart.value?.dispose() })
</script>

<template>
  <figure class="hl-echart" :aria-label="description" role="img"><div ref="el" :style="{ height: `${height}px` }" /></figure>
</template>
