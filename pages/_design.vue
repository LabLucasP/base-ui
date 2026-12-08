<script setup lang="ts">
// Catálogo vivo (§5.8): todos os componentes e estados, nos 5 perfis, claro/escuro.
// Nas apps Nuxt aparece em /_design; o hub publica o seu em hub.local/design (L8).
import { onMounted, ref, watch } from 'vue'
import { icons, confirmAction, toast, money, month, PROFILES, type Widget } from '../index'
const props = defineProps<{ initialProfile?: string; initialTheme?: string }>()
const profile = ref<(typeof PROFILES)[number]>((PROFILES as readonly string[]).includes(props.initialProfile ?? '') ? props.initialProfile as (typeof PROFILES)[number] : 'rastreamento')
const theme = ref<'sistema' | 'claro' | 'escuro'>((['claro', 'escuro'].includes(props.initialTheme ?? '') ? props.initialTheme : 'sistema') as 'sistema' | 'claro' | 'escuro')
watch([profile, theme], () => {
  if (typeof document === 'undefined') return // SSR: aplica no cliente
  document.documentElement.dataset.perfil = profile.value
  if (theme.value === 'sistema') delete document.documentElement.dataset.tema
  else document.documentElement.dataset.tema = theme.value
})
onMounted(() => { profile.value = profile.value; document.documentElement.dataset.perfil = profile.value; if (theme.value !== 'sistema') document.documentElement.dataset.tema = theme.value })
const months = ['2026-01', '2026-02', '2026-03', '2026-04', '2026-05', '2026-06', '2026-07', '2026-08', '2026-09', '2026-10', '2026-11', '2026-12']
const series = months.map((m, i) => ({ label: month(m), value: [120, 98, 143, 110, 160, 132, 171, 150, 128, 166, 190, 175][i]! }))
const widgets: Widget[] = [
  { id: 'a-pagar', title: 'A pagar no mês', type: 'kpi', data: { value: money(234000), delta: 0.08, delta_good: 'down', spark: [3, 4, 3, 5, 4, 6] } },
  { id: 'criticos', title: 'Críticos de reposição', type: 'alert', data: { severity: 'warn', count: 12, text: 'peças abaixo do mínimo' } },
  { id: 'avaliar', title: 'Avaliar vídeos', type: 'link', data: { href: '#', text: 'Abrir o modo Avaliar' } },
  { id: 'futuro', title: 'Widget de versão futura', type: 'heatmap', data: {} },
]
</script>

<template>
  <main class="hl-shell-content">
    <header class="hl-cluster">
      <h1>Catálogo · homelab-ui</h1><span class="hl-spacer" />
      <label>Perfil <select v-model="profile"><option v-for="p in PROFILES" :key="p">{{ p }}</option></select></label>
      <label>Tema <select v-model="theme"><option>sistema</option><option>claro</option><option>escuro</option></select></label>
    </header>
    <section class="hl-cluster" aria-label="Botões de ícone">
      <IconButton :icon="icons.add" label="Novo" variant="primary" />
      <IconButton :icon="icons.edit" label="Editar" />
      <IconButton :icon="icons.filter" label="Filtrar" active />
      <IconButton :icon="icons.refresh" label="Atualizando" busy />
      <IconButton :icon="icons.delete" label="Excluir" variant="danger" @click="confirmAction('Excluir este item?', { text: 'A exclusão pode ser desfeita pelo histórico.', danger: true, confirmLabel: 'Excluir' })" />
      <IconButton :icon="icons.more" label="Mais ações" variant="ghost" />
      <button class="hl-button primary" type="button" @click="toast('Alteração salva', { undo: () => toast('Desfeito') })">Salvar</button>
      <StatusBadge value="ok" domain="health" /><StatusBadge value="degraded" domain="health" /><StatusBadge value="maintenance" domain="health" /><StatusBadge value="down" domain="health" />
      <IdBadge id="pc-9f3a71c2" />
    </section>
    <div class="hl-grid">
      <KpiCard label="Gasto do mês" :value="money(120840)" :delta="-0.04" delta-good="down" :spark="[5, 6, 4, 7, 6, 5]" to="#" />
      <KpiCard label="Notas" value="26" :delta="0.12" delta-good="up" />
      <KpiCard label="Itens organizados" value="87%" />
      <KpiCard label="Ticket médio" :value="money(4650)" />
      <Card class="w-2" title="Evolução mensal" :icon="icons.explore" to="#"><ColumnChart :items="series" description="Gasto por mês, últimos 12 meses" /></Card>
      <Card class="w-2" title="Top categorias" to="#"><BarList :items="[{ label: 'Mercearia', value: 840 }, { label: 'Hortifruti', value: 420 }, { label: 'Limpeza', value: 190 }]" /></Card>
      <Card title="Sistema"><Meter label="Memória" :value="0.72" text="23 / 32 GiB" /><Meter label="Disco" :value="0.93" text="93%" /></Card>
      <Card title="Documentos"><EmptyState :icon="icons.import" text="Nenhum documento" compact /></Card>
      <WidgetRenderer v-for="w in widgets" :key="w.id" :widget="w" app-name="Exemplo" />
    </div>
  </main>
</template>
