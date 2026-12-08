import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import { nextTick } from 'vue'
import { Plus } from '@lucide/vue'
import IconButton from '../components/actions/IconButton.vue'
import IdBadge from '../components/data/IdBadge.vue'
import StatusBadge from '../components/data/StatusBadge.vue'
import WidgetRenderer from '../components/widgets/WidgetRenderer.vue'
import ConfirmDialog from '../components/actions/ConfirmDialog.vue'
import { confirmAction, answerConfirm } from '../composables/useConfirm'
import { registerLabels } from '../i18n/labels.pt-BR'

describe('componentes', () => {
  it('IconButton: rótulo vira aria-label e dica; sem texto visível', () => {
    const w = mount(IconButton, { props: { icon: Plus, label: 'Nova peça' } })
    expect(w.attributes('aria-label')).toBe('Nova peça')
    expect(w.attributes('data-dica')).toBe('Nova peça')
    expect(w.text()).toBe('')
  })
  it('IconButton ocupado fica desabilitado', () => {
    const w = mount(IconButton, { props: { icon: Plus, label: 'Salvar', busy: true } })
    expect(w.attributes('disabled')).toBeDefined()
  })
  it('IdBadge separa tag e hash', () => {
    const w = mount(IdBadge, { props: { id: 'pc-9f3a71c2' } })
    expect(w.find('.tag').text()).toBe('pc-'); expect(w.text()).toBe('pc-9f3a71c2')
  })
  it('StatusBadge nunca mostra o enum cru quando há rótulo', () => {
    expect(mount(StatusBadge, { props: { value: 'completed' } }).text()).toBe('Concluído')
    registerLabels('movement', { inventory_count: 'Contagem' })
    expect(mount(StatusBadge, { props: { domain: 'movement', value: 'inventory_count' } }).text()).toBe('Contagem')
  })
  it('WidgetRenderer: tipo desconhecido não quebra', () => {
    const w = mount(WidgetRenderer, { props: { widget: { id: 'x', title: 'Novo', type: 'heatmap', data: {} } } })
    expect(w.text()).toContain('versão mais nova')
  })
  it('WidgetRenderer: link (atalho do Avaliar, D48)', () => {
    const w = mount(WidgetRenderer, { props: { widget: { id: 'avaliar', title: 'Avaliar', type: 'link', data: { href: 'http://midia.local/avaliar', text: 'Abrir o modo Avaliar' } }, appName: 'Mídia' } })
    expect(w.find('a.hl-widget-link').attributes('href')).toBe('http://midia.local/avaliar')
    expect(w.text()).toContain('Mídia · Avaliar')
  })
  it('ConfirmDialog resolve a promessa', async () => {
    const w = mount(ConfirmDialog, { attachTo: document.body })
    const p = confirmAction('Excluir?', { danger: true })
    await nextTick(); await nextTick()
    expect(w.text()).toContain('Excluir?')
    answerConfirm(true)
    await expect(p).resolves.toBe(true)
    w.unmount()
  })
})

import DataTable from '../components/data/DataTable.vue'
import Drawer from '../components/actions/Drawer.vue'
describe('DataTable e Drawer', () => {
  const columns = [{ key: 'name', label: 'Nome', primary: true, sortable: true }, { key: 'total', label: 'Total', numeric: true, sortable: true }]
  const rows = [{ id: 'nf-00000001', name: 'B', total: 5 }, { id: 'nf-00000002', name: 'A', total: 9 }, { id: 'nf-00000003', name: 'C', total: 1 }]
  it('ordena ao clicar e marca aria-sort', async () => {
    const w = mount(DataTable, { props: { columns, rows, rowKey: 'id' } })
    await w.findAll('th button')[1]!.trigger('click')
    expect(w.findAll('tbody tr td.num').map((td) => td.text())).toEqual(['9', '5', '1'])
    expect(w.findAll('th')[1]!.attributes('aria-sort')).toBe('descending')
    await w.findAll('th button')[0]!.trigger('click')
    expect(w.findAll('tbody tr').map((tr) => tr.find('td').text())).toEqual(['A', 'B', 'C'])
  })
  it('aceita interface sem assinatura de índice (tipagem)', () => {
    interface Nota { id: string; name: string; total: number }
    const linhas: Nota[] = [{ id: 'nf-00000009', name: 'Z', total: 1 }]
    expect(mount(DataTable, { props: { columns, rows: linhas, rowKey: 'id' } }).text()).toContain('Z')
  })
  it('emite select e mostra o vazio', async () => {
    const w = mount(DataTable, { props: { columns, rows, rowKey: 'id' } })
    await w.find('tbody tr').trigger('click')
    expect(w.emitted('select')![0]![0]).toMatchObject({ id: 'nf-00000001' })
    expect(mount(DataTable, { props: { columns, rows: [], rowKey: 'id', emptyText: 'Vazio aqui' } }).text()).toContain('Vazio aqui')
  })
  it('Drawer fecha com Esc', async () => {
    const w = mount(Drawer, { props: { open: true, title: 'Nota' }, attachTo: document.body })
    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }))
    expect(w.emitted('close')).toHaveLength(1)
    w.unmount()
  })
})

import AlertBand from '../components/data/AlertBand.vue'
import Tabs from '../components/actions/Tabs.vue'
describe('AlertBand e Tabs', () => {
  it('AlertBand some quando vazia e mostra tom + link', () => {
    expect(mount(AlertBand, { props: { items: [] } }).find('ul').exists()).toBe(false)
    const w = mount(AlertBand, { props: { items: [{ id: 'a', tone: 'warn', text: '132 itens sem produto', to: '/produtos' }, { id: 'b', tone: 'info', text: 'sem link' }] } })
    expect(w.findAll('li.warn a')[0]!.attributes('href')).toBe('/produtos')
    expect(w.text()).toContain('sem link')
  })
  it('Tabs troca por clique e por setas', async () => {
    const w = mount(Tabs, { props: { tabs: [{ id: 'a', label: 'A', count: 2 }, { id: 'b', label: 'B' }], label: 'Abas', modelValue: 'a', 'onUpdate:modelValue': (v: string) => w.setProps({ modelValue: v }) } })
    expect(w.find('[aria-selected="true"]').text()).toContain('A')
    await w.findAll('button')[1]!.trigger('click')
    expect(w.find('[aria-selected="true"]').text()).toBe('B')
    await w.find('[role="tablist"]').trigger('keydown', { key: 'ArrowRight' })
    expect(w.find('[aria-selected="true"]').text()).toContain('A')
  })
})
