import { describe, expect, it } from 'vitest'
import Ajv2020 from 'ajv/dist/2020'
import addFormats from 'ajv-formats'
import idSchema from '../contracts/id.schema.json'
import health from '../contracts/health.schema.json'
import manifest from '../contracts/manifest.schema.json'
import widget from '../contracts/widget.schema.json'
import error from '../contracts/error.schema.json'
import audit from '../contracts/audit-event.schema.json'

const ajv = new Ajv2020({ allErrors: true, strict: false })
addFormats(ajv)
for (const s of [idSchema, health, manifest, widget, error, audit]) ajv.addSchema(s)
const valid = (id: string, data: unknown) => ajv.validate(`https://homelab/contracts/${id}.schema.json`, data)

describe('contratos (§7.3)', () => {
  it('manifesto', () => {
    expect(valid('manifest', { manifest_version: 1, id: 'estoque', name: 'Estoque', description: 'Estoque de componentes', icon: 'cpu', profile: 'rastreamento', url: 'http://estoque.local', health: '/api/v1/health', mcp: '/mcp' })).toBe(true)
    expect(valid('manifest', { manifest_version: 1, id: 'estoque', name: 'Estoque', description: 'x', icon: 'cpu', icon_url: 'http://estoque.local/icon-512.png', favicon_url: 'http://estoque.local/favicon.ico', profile: 'rastreamento', url: 'http://estoque.local', health: '/h' })).toBe(true)
    expect(valid('manifest', { manifest_version: 1, id: 'x', name: 'X', description: '', icon: 'cpu', profile: 'roxo', url: 'http://x.local', health: '/h' })).toBe(false)
  })
  it('health com manutenção e reinício seguro', () => {
    expect(valid('health', { status: 'maintenance', code_version: 'c0e295e', started_at: '2026-12-08T03:00:00-03:00',
      maintenance: { starts_at: '2026-12-09T03:00:00-03:00', expected_back_at: null, reason: 'deploy' },
      restart: { safe: false, reason: 'imagem em geração', next_safe_at: null } })).toBe(true)
    expect(valid('health', { status: 'up', code_version: 'c0e295e', started_at: '2026-12-08T03:00:00-03:00' })).toBe(false)
  })
  it('widgets por tipo', () => {
    expect(valid('widget', { id: 'a-pagar', title: 'A pagar', type: 'kpi', data: { value: 'R$ 2.340,00', delta: 0.08 } })).toBe(true)
    expect(valid('widget', { id: 'a-pagar', title: 'A pagar', type: 'kpi', data: {} })).toBe(false)
    expect(valid('widget', { id: 'player', title: 'Player', type: 'media', data: { items: [{ id: 'pdc-9f3a71c2', title: 'Vídeo de teste I', src: '/a.m4a', chapters: [{ start_s: 0, title: 'Horizon Static' }] }] } })).toBe(true)
    expect(valid('widget', { id: 'player', title: 'Player', type: 'media', data: { items: [{ id: '20261204-0707-x', title: 'x', src: '/a' }] } })).toBe(false)
    expect(valid('widget', { id: 'avaliar', title: 'Avaliar', type: 'link', data: { href: 'http://midia.local/avaliar', text: 'Abrir' } })).toBe(true)
  })
  it('erro e audit', () => {
    expect(valid('error', { error: { code: 'app_maintenance', message: 'Em manutenção até 03:10' } })).toBe(true)
    expect(valid('error', { error: 'texto' })).toBe(false)
    expect(valid('audit-event', { id: 'aud-5d0c3a9e', occurred_at: '2026-12-08T10:00:00-03:00', actor_kind: 'agent', actor_label: 'Codex · desktop via hub',
      via: 'hub', channel: 'mcp', operation: 'transactions.import', entity_type: 'transaction', entity_id: 'lan-e24b8f6d', batch_id: 'lot-0b6e44d8', before: null, after: { amount: 1000 } })).toBe(true)
    expect(valid('audit-event', { id: 7, occurred_at: 'x', actor_kind: 'agent', actor_label: 'x', channel: 'mcp', operation: 'a.b', entity_type: 'x' })).toBe(false)
  })
})
