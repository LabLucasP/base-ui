<script setup lang="ts">
// Playground (só desenvolvimento): todos os componentes e estados do base-ui, em todos os perfis e temas.
// Vite: `npm run dev`. Nuxt (apps que estendem o layer): /_ui, só com `nuxi dev`.
import { computed, onMounted, reactive, ref, watch } from 'vue'
import {
  AppShell, AppTopBar, IconButton, StatusBadge, IdBadge, EmptyState, Card, KpiCard, Sparkline, BarList, ColumnChart, Meter,
  WidgetRenderer, MediaPlayer, DataTable, DetailDialog, Tile, ThemePicker, AlertBand, Tabs, EChart, type Column, type AlertItem, icons, toast, confirmAction, money, moneyCompact, month, date, dateTimeShort, relative, percent,
  change, duration, number, newId, label, registerLabels, PROFILES, type Profile, type Widget, type NavItem, type IconAction,
} from '../index'
import type { MediaItem } from '../composables/useMedia'
import { toneUrl } from './fake-audio'

const props = defineProps<{ initialProfile?: string; initialTheme?: string }>()
type Theme = 'sistema' | 'claro' | 'escuro'
const profile = ref<Profile>((PROFILES as readonly string[]).includes(props.initialProfile ?? '') ? (props.initialProfile as Profile) : 'rastreamento')
const savedTheme = typeof localStorage === 'undefined' ? null : localStorage.getItem('hl-tema')
const theme = ref<Theme>((['claro', 'escuro'] as string[]).includes(props.initialTheme ?? savedTheme ?? '') ? ((props.initialTheme ?? savedTheme) as Theme) : 'sistema')
function applyTheme() {
  if (typeof document === 'undefined') return
  const root = document.documentElement
  root.dataset.perfil = profile.value
  if (theme.value === 'sistema') delete root.dataset.tema
  else root.dataset.tema = theme.value
  readTokens()
}
watch([profile, theme], applyTheme)

// ---------- navegação (o próprio playground usa o AppShell) ----------
const SECTIONS = [
  ['cores', 'Cores', icons.view], ['tipografia', 'Tipografia', icons.list], ['botoes', 'Botões', icons.add],
  ['icones', 'Ícones', icons.apps], ['formularios', 'Formulários', icons.edit], ['feedback', 'Avisos e diálogos', icons.notifications],
  ['estados', 'Estados e IDs', icons.history], ['kpis', 'KPIs e cards', icons.dashboard], ['graficos', 'Gráficos', icons.explore],
  ['tabelas', 'Tabelas e detalhe', icons.receipt], ['tiles', 'Botões grandes', icons.apps], ['analise', 'Alertas, abas e ECharts', icons.explore], ['widgets', 'Widgets', icons.open], ['formatos', 'Formatos', icons.filter],
] as const
const current = ref('cores')
const nav = computed<NavItem[]>(() => SECTIONS.map(([id, text, icon]) => ({ to: `#${id}`, label: text, icon, active: current.value === id })))

// ---------- cores: lê os valores reais aplicados ----------
const TOKEN_GROUPS: [string, string[]][] = [
  ['Neutros', ['--bg', '--surface', '--surface-2', '--border', '--grid', '--text', '--text-muted']],
  ['Acento do perfil', ['--accent', '--accent-strong', '--accent-soft', '--on-accent']],
  ['Estados', ['--ok', '--ok-soft', '--warn', '--warn-soft', '--danger', '--danger-soft', '--info', '--info-soft']],
  ['Gráfico categórico', Array.from({ length: 8 }, (_, i) => `--chart-${i + 1}`)],
  ['Gráfico sequencial', Array.from({ length: 5 }, (_, i) => `--chart-seq-${i + 1}`)],
]
const tokenValues = reactive<Record<string, string>>({})
function readTokens() {
  requestAnimationFrame(() => {
    const cs = getComputedStyle(document.documentElement)
    for (const [, names] of TOKEN_GROUPS) for (const n of names) tokenValues[n] = cs.getPropertyValue(n).trim()
  })
}

// ---------- botões ----------
const VARIANTS = ['neutral', 'primary', 'danger', 'ghost'] as const
const SIZES = ['sm', 'md', 'lg'] as const
const toggled = ref(false)
const busy = ref(false)
function simulateBusy() { busy.value = true; setTimeout(() => { busy.value = false; toast('Concluído', { tone: 'ok' }) }, 1500) }
const iconNames = Object.keys(icons) as IconAction[]

// ---------- formulários ----------
const form = reactive({ text: 'Mercado Bom Preço', number: 42, select: 'mensal', area: 'Observação longa\ncom duas linhas', check: true, range: 60, date: '2026-12-08' })

// ---------- avisos e diálogos ----------
const lastAnswer = ref('—')
async function ask(kind: 'simples' | 'perigo' | 'texto') {
  const ok = kind === 'perigo'
    ? await confirmAction('Excluir 3 lançamentos?', { text: 'Eles continuam no histórico de alterações e podem ser restaurados.', danger: true, confirmLabel: 'Excluir' })
    : kind === 'texto'
      ? await confirmAction('Reiniciar o assistente?', { text: 'Todos os serviços param e voltam em 1 a 3 minutos. Conversas em andamento são interrompidas.' })
      : await confirmAction('Executar curadoria agora?')
  lastAnswer.value = ok ? 'Confirmou' : 'Cancelou'
}
function burst() { ['Primeiro aviso', 'Segundo aviso', 'Terceiro aviso'].forEach((t, i) => setTimeout(() => toast(t), i * 250)) }

// ---------- rótulos ----------
registerLabels('movimento', { inventory_count: 'Contagem', consumption: 'Consumo', transfer: 'Transferência' })
const STATUS_SETS: [string, string[]][] = [
  ['health', ['ok', 'degraded', 'maintenance', 'down']],
  ['status', ['active', 'pending', 'running', 'queued', 'done', 'failed', 'archived', 'draft', 'new']],
  ['movimento', ['inventory_count', 'consumption', 'transfer']],
]
const sampleIds = ['pc-9f3a71c2', 'loc-0b6e44d8', 'nf-7c1e9a03', 'aud-5d0c3a9e']
const freshId = ref(newId('lan'))

// ---------- gráficos ----------
const MONTHS = ['2026-01', '2026-02', '2026-03', '2026-04', '2026-05', '2026-06', '2026-07', '2026-08', '2026-09', '2026-10', '2026-11', '2026-12']
const VALUES = [120840, 98200, 143300, 110000, 160500, 132000, 171900, 150200, 128000, 166400, 190300, 175000]
const year = MONTHS.map((m, i) => ({ label: month(m), value: VALUES[i]!, tooltip: `${month(m)} · ${money(VALUES[i]!)}` }))
const few = year.slice(-3)
const zeros = year.map((p) => ({ ...p, value: 0 }))
const bars = [
  { label: 'Mercearia', value: 84000, text: money(84000), to: '#' }, { label: 'Hortifruti', value: 42000, text: money(42000) },
  { label: 'Limpeza', value: 19000, text: money(19000) }, { label: 'Padaria e confeitaria artesanal', value: 15500, text: money(15500) },
  { label: 'Bebidas', value: 9000, text: money(9000) }, { label: 'Higiene', value: 4000, text: money(4000) },
]

// ---------- tabelas e detalhe ----------
const noteColumns: Column[] = [
  { key: 'issuer', label: 'Estabelecimento', primary: true, sortable: true },
  { key: 'issued_at', label: 'Data', sortable: true, width: '120px' },
  { key: 'items', label: 'Itens', numeric: true, sortable: true, width: '80px' },
  { key: 'total', label: 'Total', numeric: true, sortable: true, width: '130px' },
  { key: 'status', label: 'Situação', hideOnMobile: true, width: '140px' },
  { key: 'id', label: 'ID', hideOnMobile: true, width: '130px' },
  { key: 'acao', label: '', width: '56px' },
]
const noteRows = [
  { id: 'nf-7c1e9a03', issuer: 'MERCADO EXEMPLO COMERCIO DE ALIMENTOS LTDA', issued_at: '2026-11-13', items: 68, total: 99795, status: 'done' },
  { id: 'nf-0b6e44d8', issuer: 'Padaria Exemplo', issued_at: '2026-11-20', items: 4, total: 2390, status: 'done' },
  { id: 'nf-9f3a71c2', issuer: 'Farmácia Exemplo', issued_at: '2026-10-02', items: 2, total: 5480, status: 'failed' },
  { id: 'nf-5d0c3a9e', issuer: 'Hortifruti Exemplo', issued_at: '2026-09-28', items: 17, total: 8712, status: 'pending' },
]
const selectedNote = ref<(typeof noteRows)[number] | null>(null)
const detailTab = ref('itens')
const detailTabs = [{ id: 'itens', label: 'Itens', count: 30 }, { id: 'curta', label: 'Aba curta' }]
// Ícone em SVG como texto (como as apps guardam no banco): desenhado como máscara pelo Tile.
const sampleSvg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none" stroke="#000" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M1 24h6l2.5-7 5 14 5-14 5 14 5-14 5 14 2.5-7h6"/></svg>'
const itemColumns: Column[] = [{ key: 'descricao', label: 'Descrição', primary: true }, { key: 'qtd', label: 'Qtd.', numeric: true, width: '70px' }, { key: 'total', label: 'Total', numeric: true, width: '110px' }]
const itemRows = Array.from({ length: 30 }, (_, i) => ({ id: `nfi-${(i + 1).toString(16).padStart(8, '0')}`, descricao: `Item fictício ${i + 1}`, qtd: (i % 4) + 1, total: 199 * (i + 3) }))
// ---------- alertas, abas, ECharts ----------
const alertItems: AlertItem[] = [
  { id: 'falha', tone: 'danger', text: '1 nota não importada', to: '#tabelas' },
  { id: 'categoria', tone: 'warn', text: '93% do gasto sem categoria' },
  { id: 'diferenca', tone: 'info', text: '13 notas com diferença entre total e itens', to: '#tabelas' },
]
const tab = ref('pendentes')
const tabs = [{ id: 'pendentes', label: 'Pendentes', count: 132, icon: icons.notifications }, { id: 'produtos', label: 'Produtos', count: 314 }, { id: 'alternativas', label: 'Alternativas', count: 121 }]
const echartOption = computed(() => ({
  tooltip: { trigger: 'axis' }, legend: { top: 0 },
  xAxis: { type: 'category', data: MONTHS.map((m) => month(m)) },
  yAxis: { type: 'value', axisLabel: { formatter: (v: number) => moneyCompact(v) } },
  series: [
    { name: 'Mercearia', type: 'bar', stack: 'total', data: VALUES.map((v) => Math.round(v * 0.6)) },
    { name: 'Hortifruti', type: 'bar', stack: 'total', data: VALUES.map((v) => Math.round(v * 0.25)) },
    { name: 'Limpeza', type: 'bar', stack: 'total', data: VALUES.map((v) => Math.round(v * 0.15)) },
  ],
}))
const lastSelected = ref('—')
// ---------- widgets ----------
const mediaItems = ref<MediaItem[]>([])
onMounted(() => {
  applyTheme()
  if (new URLSearchParams(location.search).has('detalhe')) selectedNote.value = noteRows[0]! // ?detalhe abre o DetailDialog (testes visuais)
  mediaItems.value = [
    { id: 'pdc-9f3a71c2', title: 'Tom de teste A', subtitle: 'Playground', duration_s: 12, src: toneUrl(12, [220, 277, 330]), mime: 'audio/wav',
      chapters: [{ start_s: 0, title: 'Lá' }, { start_s: 4, title: 'Dó sustenido' }, { start_s: 8, title: 'Mi' }] },
    { id: 'pdc-0b6e44d8', title: 'Tom de teste B', subtitle: 'Playground', duration_s: 6, src: toneUrl(6, [330, 440]), mime: 'audio/wav' },
  ]
  const observer = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) current.value = e.target.id
  }, { rootMargin: '-40% 0px -55% 0px' })
  for (const [id] of SECTIONS) { const el = document.getElementById(id); if (el) observer.observe(el) }
})
const widgets = computed<Widget[]>(() => [
  { id: 'a-pagar', title: 'A pagar no mês', type: 'kpi', link: '#', data: { value: money(234000), delta: 0.08, delta_good: 'down', spark: [3, 4, 3, 5, 4, 6] } },
  { id: 'faturas', title: 'Faturas 12 meses', type: 'timeseries', link: '#', data: { points: year } },
  { id: 'faturas-vazio', title: 'Série sem dados', type: 'timeseries', data: { points: [] } },
  { id: 'categorias', title: 'Top categorias', type: 'bar', data: { items: bars.slice(0, 4) } },
  { id: 'atencao', title: 'Precisam de atenção', type: 'list', data: { items: [
    { id: 'pc-9f3a71c2', label: 'Resistor 10k 0603', detail: '2 / 50', link: '#' }, { label: 'Capacitor 100nF', detail: '8 / 100' }, { label: 'LED vermelho 3 mm', detail: '0 / 20' }] } },
  { id: 'lista-vazia', title: 'Lista vazia', type: 'list', data: { items: [] } },
  { id: 'criticos', title: 'Críticos de reposição', type: 'alert', link: '#', data: { severity: 'danger', count: 12, text: 'peças abaixo do mínimo' } },
  { id: 'aprovacao', title: 'Aguardando aprovação', type: 'alert', data: { severity: 'warn', count: 3, text: 'faixas para ouvir' } },
  { id: 'deploy', title: 'Manutenção', type: 'alert', data: { severity: 'info', count: 1, text: 'reinício agendado às 03:00' } },
  { id: 'fila', title: 'Fila de produção', type: 'progress', data: { items: [
    { label: 'Álbum de teste Vol. 2', value: 0.35, text: '35%' }, { label: 'Série de teste', value: 0.8, text: '80%' }, { label: 'Disco', value: 0.95, text: '95%' }] } },
  { id: 'resultados', title: 'Resultados das avaliações', type: 'table', data: {
    columns: [{ key: 'video', label: 'Vídeo' }, { key: 'nota', label: 'Nota', numeric: true }, { key: 'n', label: 'Avaliações', numeric: true }],
    rows: [{ video: 'Vídeo de teste I', nota: '7,5', n: 4 }, { video: 'Álbum de teste Vol. 1', nota: '8,8', n: 6 }, { video: 'Série de teste', nota: '8,1', n: 5 }] } },
  { id: 'player', title: 'Player', type: 'media', data: { items: mediaItems.value } },
  { id: 'avaliar', title: 'Avaliar vídeos', type: 'link', data: { href: '#', text: 'Abrir o modo Avaliar' } },
  { id: 'futuro', title: 'Tipo desconhecido', type: 'heatmap', data: {} },
])

// ---------- formatos ----------
const now = new Date()
const FORMATS: [string, string][] = [
  ['money(123456)', money(123456)], ['moneyCompact(1234567800)', moneyCompact(1234567800)], ['number(1299)', number(1299)],
  ['percent(0.873)', percent(0.873)], ['change(0.04)', change(0.04)], ['change(-0.125)', change(-0.125)],
  ['month("2026-05")', month('2026-05')], ['date(agora)', date(now)], ['dateTimeShort(agora)', dateTimeShort(now)],
  ['relative(−3 min)', relative(new Date(now.getTime() - 180000), now)], ['relative(+2 h)', relative(new Date(now.getTime() + 7200000), now)],
  ['duration(382)', duration(382)], ['duration(3723)', duration(3723)],
  ['label("status", "completed")', label('status', 'completed')], ['label("movimento", "inventory_count")', label('movimento', 'inventory_count')],
]
</script>

<template>
  <AppShell app-name="base-ui" :profile="profile" :nav="nav" :app-icon="icons.apps" rail-open-by-default>
    <template #topbar>
      <AppTopBar title="Playground" :icon="icons.apps">
        <template #filters>
          <select v-model="profile" aria-label="Perfil"><option v-for="p in PROFILES" :key="p" :value="p">{{ p }}</option></select>
          <select v-model="theme" aria-label="Tema"><option value="sistema">tema do sistema</option><option value="claro">claro</option><option value="escuro">escuro</option></select>
        </template>
        <IconButton :icon="icons.notifications" label="Testar aviso" @click="toast('Aviso de teste')" />
        <IconButton :icon="icons.help" label="Só aparece em desenvolvimento" variant="ghost" />
      </AppTopBar>
    </template>

    <p class="muted pg-note">Tela de desenvolvimento: não entra em produção. Troque perfil e tema no topo; reduza a janela para 390 px para ver o celular.
      <template v-if="profile === 'assistente'"> O perfil assistente é sempre escuro.</template></p>

    <section id="cores" class="pg-section">
      <h2>Cores <small class="muted">({{ profile }})</small></h2>
      <div v-for="[group, names] in TOKEN_GROUPS" :key="group" class="pg-swatches">
        <h3>{{ group }}</h3>
        <div class="pg-swatch-row">
          <div v-for="n in names" :key="n" class="pg-swatch">
            <span class="chip" :style="{ background: `var(${n})` }" />
            <code>{{ n }}</code><span class="muted mono">{{ tokenValues[n] }}</span>
          </div>
        </div>
      </div>
      <div class="hl-cluster">
        <span class="pg-on-accent">Texto sobre acento</span>
        <span class="pg-pair ok">Estado ok</span><span class="pg-pair warn">Estado atenção</span><span class="pg-pair danger">Estado crítico</span><span class="pg-pair info">Estado informação</span>
      </div>
    </section>

    <section id="tipografia" class="pg-section">
      <h2>Tipografia</h2>
      <div class="hl-card pg-type">
        <h1>Título de página (h1, 20 px)</h1>
        <h2>Título de seção (h2, 16 px)</h2>
        <h3>Rótulo de card (h3)</h3>
        <p>Texto base de 14 px. A tela principal mostra só resumos e gráficos; o detalhe fica a um clique.</p>
        <p class="muted">Texto secundário em --text-muted.</p>
        <p class="tabular">Números tabulares: 1.208,40 · 98,00 · 12.345,67</p>
        <p class="mono">Monoespaçado: pc-9f3a71c2</p>
        <p><a href="#tipografia">Link no acento do perfil</a></p>
      </div>
    </section>

    <section id="botoes" class="pg-section">
      <h2>Botões</h2>
      <table class="pg-matrix">
        <thead><tr><th /><th v-for="s in SIZES" :key="s">{{ s }}</th><th>ativo</th><th>ocupado</th><th>desabilitado</th></tr></thead>
        <tbody>
          <tr v-for="v in VARIANTS" :key="v">
            <th>{{ v }}</th>
            <td v-for="s in SIZES" :key="s"><IconButton :icon="icons.add" :label="`${v} ${s}`" :variant="v" :size="s" /></td>
            <td><IconButton :icon="icons.filter" :label="`${v} ativo`" :variant="v" active /></td>
            <td><IconButton :icon="icons.refresh" :label="`${v} ocupado`" :variant="v" busy /></td>
            <td><IconButton :icon="icons.delete" :label="`${v} desabilitado`" :variant="v" disabled /></td>
          </tr>
        </tbody>
      </table>
      <div class="hl-cluster">
        <IconButton :icon="icons.filter" label="Alternar filtro" :active="toggled" @click="toggled = !toggled" />
        <IconButton :icon="icons.save" label="Salvar (simula 1,5 s)" variant="primary" :busy="busy" @click="simulateBusy" />
        <span class="muted">Dicas: </span>
        <IconButton :icon="icons.back" label="Dica acima (padrão)" />
        <IconButton :icon="icons.back" label="Dica abaixo" tooltip-side="baixo" />
        <IconButton :icon="icons.back" label="Dica à direita" tooltip-side="direita" />
      </div>
      <div class="hl-cluster">
        <button class="hl-button primary" type="button">Salvar</button>
        <button class="hl-button" type="button">Cancelar</button>
        <button class="hl-button danger" type="button">Excluir</button>
        <span class="muted">Botão com texto só na ação primária de formulário ou diálogo.</span>
      </div>
    </section>

    <section id="tema" class="pg-section">
      <h2>Tema deste aparelho <small class="muted">(ThemePicker; o menu lateral tem o atalho)</small></h2>
      <ThemePicker />
    </section>

    <section id="icones" class="pg-section">
      <h2>Ícones <small class="muted">(icon-map: mesma ação, mesmo ícone)</small></h2>
      <div class="pg-icons">
        <div v-for="name in iconNames" :key="name" class="pg-icon">
          <IconButton :icon="icons[name]" :label="name" variant="ghost" /><code>{{ name }}</code>
        </div>
      </div>
    </section>

    <section id="formularios" class="pg-section">
      <h2>Formulários</h2>
      <form class="hl-card pg-form" @submit.prevent="toast('Formulário enviado', { tone: 'ok' })">
        <label>Texto <input v-model="form.text"></label>
        <label>Número <input v-model.number="form.number" type="number" class="tabular"></label>
        <label>Data <input v-model="form.date" type="date"></label>
        <label>Seleção <select v-model="form.select"><option value="unico">Único</option><option value="mensal">Mensal</option><option value="parcelado">Parcelado</option></select></label>
        <label class="wide">Texto longo <textarea v-model="form.area" rows="3" /></label>
        <label>Desabilitado <input value="Não editável" disabled></label>
        <label>Intervalo ({{ form.range }}) <input v-model.number="form.range" type="range" min="0" max="100"></label>
        <label class="pg-check"><input v-model="form.check" type="checkbox"> Caixa de seleção</label>
        <div class="wide hl-cluster"><button class="hl-button primary" type="submit">Salvar</button><button class="hl-button" type="reset">Limpar</button></div>
      </form>
    </section>

    <section id="feedback" class="pg-section">
      <h2>Avisos e diálogos</h2>
      <div class="hl-cluster">
        <button class="hl-button" type="button" @click="toast('Alteração salva')">Aviso neutro</button>
        <button class="hl-button" type="button" @click="toast('Importadas 12 transações', { tone: 'ok' })">Aviso de sucesso</button>
        <button class="hl-button" type="button" @click="toast('Falha ao importar: a nota já existe', { tone: 'danger' })">Aviso de erro</button>
        <button class="hl-button" type="button" @click="toast('Lançamento arquivado', { undo: () => { toast('Arquivamento desfeito', { tone: 'ok' }) } })">Aviso com desfazer</button>
        <button class="hl-button" type="button" @click="toast('Um aviso bem mais longo que o normal, para conferir a quebra de linha e a largura máxima do componente em telas pequenas.')">Aviso longo</button>
        <button class="hl-button" type="button" @click="burst">Três avisos seguidos</button>
      </div>
      <div class="hl-cluster">
        <button class="hl-button" type="button" @click="ask('simples')">Confirmação simples</button>
        <button class="hl-button" type="button" @click="ask('texto')">Confirmação com explicação</button>
        <button class="hl-button danger" type="button" @click="ask('perigo')">Confirmação destrutiva</button>
        <span class="muted">Última resposta: <strong>{{ lastAnswer }}</strong></span>
      </div>
    </section>

    <section id="estados" class="pg-section">
      <h2>Estados e IDs</h2>
      <div v-for="[domain, values] in STATUS_SETS" :key="domain" class="hl-cluster">
        <code class="pg-domain">{{ domain }}</code><StatusBadge v-for="v in values" :key="v" :domain="domain" :value="v" />
      </div>
      <div class="hl-cluster">
        <code class="pg-domain">IdBadge</code><IdBadge v-for="i in sampleIds" :key="i" :id="i" /><IdBadge :id="freshId" />
        <IconButton :icon="icons.refresh" label="Gerar outro ID" size="sm" @click="freshId = newId('lan')" />
        <IdBadge id="3b89d6fa-6759-48bc-b74d-2d8c1b73d145" /><span class="muted">(fora do padrão: mostrado inteiro)</span>
      </div>
      <div class="hl-grid">
        <Card title="Vazio (padrão)"><EmptyState :icon="icons.import" text="Nenhuma nota importada" /></Card>
        <Card title="Vazio com ação"><EmptyState :icon="icons.import" text="Nenhuma nota importada"><IconButton :icon="icons.add" label="Importar nota" variant="primary" /></EmptyState></Card>
        <Card title="Vazio compacto"><EmptyState :icon="icons.list" text="Sem documentos" compact /></Card>
        <Card title="Sem ícone"><EmptyState text="Nada por aqui" /></Card>
      </div>
    </section>

    <section id="kpis" class="pg-section">
      <h2>KPIs e cards</h2>
      <div class="hl-grid">
        <KpiCard label="Gasto do mês" :value="money(120840)" :delta="-0.04" delta-good="down" :spark="[5, 6, 4, 7, 6, 5]" to="#kpis" hint="Queda é bom" />
        <KpiCard label="A pagar" :value="money(234000)" :delta="0.12" delta-good="down" />
        <KpiCard label="Notas" value="26" :delta="0.12" delta-good="up" :icon="icons.list" />
        <KpiCard label="Sem variação" value="87" unit="%" :delta="0" delta-good="up" />
        <KpiCard label="Valor muito longo" :value="money(123456789012)" />
        <KpiCard label="Só sparkline" value="302" unit="falas" :spark="[12, 30, 8, 0, 44, 21, 17, 9, 33, 40]" />
        <Card class="w-2" title="Card com link e ação" :icon="icons.dashboard" to="#kpis">
          <template #actions><IconButton :icon="icons.more" label="Mais ações" size="sm" variant="ghost" /></template>
          <p>Conteúdo do card. O <code>›</code> leva à tela de detalhe.</p>
        </Card>
      </div>
    </section>

    <section id="graficos" class="pg-section">
      <h2>Gráficos</h2>
      <div class="hl-grid">
        <Card class="w-2" title="Colunas · 12 meses"><ColumnChart :items="year" description="Gasto por mês" /></Card>
        <Card title="Colunas · 3 pontos"><ColumnChart :items="few" description="Últimos 3 meses" :height="90" /></Card>
        <Card title="Colunas · tudo zero"><ColumnChart :items="zeros" description="Sem gastos" :height="90" /></Card>
        <Card class="w-2" title="Barras · top 6 (rótulo longo, link no primeiro)"><BarList :items="bars" /></Card>
        <Card title="Medidores">
          <Meter label="Normal" :value="0.4" text="40%" /><Meter label="Atenção" :value="0.8" text="80%" />
          <Meter label="Crítico" :value="0.96" text="96%" /><Meter label="Invertido" :icon="icons.list" :value="0.1" text="10% coberto" invert />
        </Card>
        <Card title="Sparklines"><div class="hl-cluster"><Sparkline :values="[1, 3, 2, 5, 4, 6]" /><Sparkline :values="[6, 5, 4, 3, 2, 1]" :width="120" /><Sparkline :values="[2, 2]" /></div></Card>
      </div>
    </section>

    <section id="tabelas" class="pg-section">
      <h2>Tabelas e detalhe <small class="muted">(clique numa linha; no celular a tabela vira cartões)</small></h2>
      <DataTable :columns="noteColumns" :rows="noteRows" row-key="id" :selected-key="selectedNote?.id ?? null" :initial-sort="{ key: 'issued_at', dir: 'desc' }" @select="selectedNote = $event">
        <template #cell-issued_at="{ value }">{{ date(String(value) + 'T12:00:00') }}</template>
        <template #cell-total="{ value }">{{ money(Number(value)) }}</template>
        <template #cell-status="{ value }"><StatusBadge :value="String(value)" /></template>
        <template #cell-id="{ value }"><IdBadge :id="String(value)" /></template>
        <template #cell-acao><IconButton :icon="icons.refresh" label="Reimportar esta nota na SEFAZ" size="sm" @click.stop="toast('Reimportação simulada')" /></template>
      </DataTable>
      <DataTable :columns="noteColumns" :rows="[]" row-key="id" empty-text="Nenhuma nota no período" />
      <DetailDialog :open="!!selectedNote" height="86vh" :title="selectedNote?.issuer ?? ''" :subtitle="selectedNote ? `${date(selectedNote.issued_at + 'T12:00:00')} · ${money(selectedNote.total)}` : ''" @close="selectedNote = null">
        <template #actions><IconButton :icon="icons.refresh" label="Atualizar nota" variant="ghost" tooltip-side="baixo" /></template>
        <template #tabs><Tabs v-model="detailTab" :tabs="detailTabs" label="Detalhe da nota" /></template>
        <p v-if="selectedNote && detailTab === 'curta'" class="muted">Aba com pouco conteúdo: o diálogo mantém a mesma altura.</p>
        <template v-else-if="selectedNote">
          <div class="hl-cluster"><StatusBadge :value="selectedNote.status" /><IdBadge :id="selectedNote.id" /></div>
          <div class="hl-grid">
            <KpiCard label="Total" :value="money(selectedNote.total)" />
            <KpiCard label="Itens" :value="String(selectedNote.items)" />
            <KpiCard label="Média por item" :value="money(Math.round(selectedNote.total / Math.max(selectedNote.items, 1)))" />
            <KpiCard label="Economia possível" :value="money(1234)" />
          </div>
          <DataTable :columns="itemColumns" :rows="itemRows" row-key="id">
            <template #cell-total="{ value }">{{ money(Number(value)) }}</template>
          </DataTable>
          <p class="muted">Fim da lista de itens (30 linhas fictícias: o painel precisa rolar até aqui).</p>
        </template>
      </DetailDialog>
    </section>

    <section id="tiles" class="pg-section">
      <h2>Botões grandes <small class="muted">(Tile: escolha antes de uma lista, ex.: categorias)</small></h2>
      <div class="hl-tiles">
        <Tile title="Resistores" :icon-svg="sampleSvg" :count="71" hint="peças" to="#tiles" />
        <Tile title="Circuitos integrados — analógicos e especiais" :icon="icons.dashboard" :count="6" hint="peças" to="#tiles" />
        <Tile title="Sem ícone" :count="0" hint="peças" @click="toast('Tile como botão')" />
        <Tile title="Ver lista completa" :icon="icons.list" @click="toast('Tile como botão')" />
      </div>
    </section>

    <section id="analise" class="pg-section">
      <h2>Alertas, abas e ECharts</h2>
      <AlertBand :items="alertItems" />
      <AlertBand :items="[]" /><span class="muted">(faixa vazia não aparece)</span>
      <Tabs v-model="tab" :tabs="tabs" label="Organização dos produtos" />
      <p class="muted">Aba ativa: <strong>{{ tab }}</strong> (setas ← → trocam de aba)</p>
      <Card title="ECharts · barras empilhadas por categoria (cores do perfil)">
        <EChart :option="echartOption" description="Gasto mensal por categoria" :height="280" @select="lastSelected = `${$event.seriesName} · ${$event.name}`" />
        <p class="muted">Último clique: {{ lastSelected }}</p>
      </Card>
    </section>

    <section id="widgets" class="pg-section">
      <h2>Widgets <small class="muted">(como o hub desenha o JSON de cada app)</small></h2>
      <div class="hl-grid">
        <WidgetRenderer v-for="w in widgets" :key="w.id" :widget="w" app-name="Exemplo"
          :class="{ 'w-2': ['timeseries', 'table', 'media'].includes(w.type) }" />
      </div>
      <Card title="MediaPlayer direto (mesmo player único do widget)"><MediaPlayer v-if="mediaItems.length" :items="mediaItems" /></Card>
    </section>

    <section id="formatos" class="pg-section">
      <h2>Formatos e rótulos</h2>
      <table class="pg-formats">
        <tbody><tr v-for="[call, out] in FORMATS" :key="call"><td><code>{{ call }}</code></td><td class="tabular">{{ out }}</td></tr></tbody>
      </table>
    </section>
  </AppShell>
</template>

<style>
.pg-note { font-size: var(--fs-13); }
.pg-section { display: flex; flex-direction: column; gap: var(--sp-3); scroll-margin-top: calc(var(--topbar-h) + var(--sp-4)); padding-bottom: var(--sp-6); border-bottom: 1px solid var(--border); }
.pg-section > h2 small { font-weight: var(--fw-regular); font-size: var(--fs-13); }
.pg-swatches h3 { margin-bottom: var(--sp-2); }
.pg-swatch-row { display: grid; grid-template-columns: repeat(auto-fill, minmax(170px, 1fr)); gap: var(--sp-2); }
.pg-swatch { display: grid; grid-template-columns: 28px 1fr; grid-template-rows: auto auto; column-gap: var(--sp-2); align-items: center; font-size: var(--fs-12); }
.pg-swatch .chip { grid-row: span 2; width: 28px; height: 28px; border-radius: var(--radius-control); border: 1px solid var(--border); }
.pg-on-accent { background: var(--accent); color: var(--on-accent); padding: 4px 10px; border-radius: var(--radius-control); }
.pg-pair { padding: 4px 10px; border-radius: var(--radius-control); }
.pg-pair.ok { background: var(--ok-soft); color: var(--ok); } .pg-pair.warn { background: var(--warn-soft); color: var(--warn); }
.pg-pair.danger { background: var(--danger-soft); color: var(--danger); } .pg-pair.info { background: var(--info-soft); color: var(--info); }
.pg-type { gap: var(--sp-2); }
.pg-matrix { border-collapse: collapse; width: max-content; }
.pg-matrix th, .pg-matrix td { padding: 6px 10px; text-align: center; font-weight: var(--fw-medium); font-size: var(--fs-12); color: var(--text-muted); }
.pg-matrix tbody th { text-align: right; }
.pg-icons { display: grid; grid-template-columns: repeat(auto-fill, minmax(130px, 1fr)); gap: var(--sp-1); }
.pg-icon { display: flex; align-items: center; gap: var(--sp-2); font-size: var(--fs-12); }
.pg-form { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: var(--sp-3); }
.pg-form label { display: grid; gap: 4px; font-size: var(--fs-13); color: var(--text-muted); }
.pg-form .wide { grid-column: 1 / -1; }
.pg-form .pg-check { display: flex; align-items: center; gap: var(--sp-2); }
.pg-form .pg-check input { min-height: auto; accent-color: var(--accent); }
.pg-domain { min-width: 90px; font-size: var(--fs-12); color: var(--text-muted); }
.pg-formats { border-collapse: collapse; font-size: var(--fs-13); width: auto; }
.pg-formats td { padding: 4px 12px 4px 0; border-bottom: 1px solid var(--grid); }
@media (max-width: 760px) { .pg-matrix { display: block; overflow-x: auto; width: 100%; } }
</style>
