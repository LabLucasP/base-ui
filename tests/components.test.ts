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
    const w = mount(WidgetRenderer, { props: { widget: { id: 'avaliar', title: 'Avaliar', type: 'link', data: { href: 'http://midia.local/avaliar', text: 'Abrir o modo Avaliar' } }, appName: 'app de mídia' } })
    expect(w.find('a.hl-widget-link').attributes('href')).toBe('http://midia.local/avaliar')
    expect(w.text()).toContain('app de mídia · Avaliar')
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
