// O playground é só de desenvolvimento: o layer não pode publicar páginas em produção.
import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import Playground from '../playground/Playground.vue'

describe('playground', () => {
  it('o layer não tem pages/ (nenhuma rota em produção)', () => {
    expect(existsSync(join(process.cwd(), 'pages'))).toBe(false)
  })
  it('a rota /_ui só é registrada em $development', () => {
    const cfg = readFileSync(join(process.cwd(), 'nuxt.config.ts'), 'utf8')
    const dev = cfg.indexOf('$development'), route = cfg.indexOf("path: '/_ui'")
    expect(dev).toBeGreaterThan(-1); expect(route).toBeGreaterThan(dev)
  })
  it('renderiza todas as seções', () => {
    globalThis.IntersectionObserver ??= class { observe() {} disconnect() {} unobserve() {} } as never
    URL.createObjectURL ??= () => 'blob:teste'
    const w = mount(Playground, { attachTo: document.body })
    for (const id of ['cores', 'tipografia', 'botoes', 'icones', 'formularios', 'feedback', 'estados', 'kpis', 'graficos', 'tabelas', 'analise', 'widgets', 'formatos'])
      expect(w.find(`#${id}`).exists(), id).toBe(true)
    expect(w.findAll('.hl-icon-button').length).toBeGreaterThan(40)
    w.unmount()
  })
})
