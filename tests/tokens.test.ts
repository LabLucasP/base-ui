// Cada perfil precisa ter todas as variáveis e passar em contraste AA (§5.2.1).
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
const css = readFileSync(join(process.cwd(), 'css/tokens.css'), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '')
const PROFILES = ['rastreamento', 'entretenimento', 'arquivos', 'sistema', 'assistente']
const REQUIRED = ['--accent', '--accent-strong', '--accent-soft', '--on-accent', ...Array.from({ length: 8 }, (_, i) => `--chart-${i + 1}`), ...Array.from({ length: 5 }, (_, i) => `--chart-seq-${i + 1}`)]

function vars(block: string) { return Object.fromEntries([...block.matchAll(/(--[\w-]+)\s*:\s*([^;]+);/g)].map((m) => [m[1], m[2]!.trim()])) }
function block(selector: string) {
  const i = css.indexOf(selector + ' {'); if (i < 0) throw new Error(`bloco ausente: ${selector}`)
  return vars(css.slice(i, css.indexOf('}', i)))
}
const base = { dark: block(':root[data-tema="escuro"]') }
// :root aparece duas vezes (comum + claro); junta as duas
const rootLight = Object.assign({}, ...[...css.matchAll(/(^|\n):root \{([\s\S]*?)\}/g)].map((m) => vars(m[2]!)))
function lum(hex: string) {
  const c = hex.replace('#', ''); const n = [0, 2, 4].map((i) => parseInt(c.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4))
  return 0.2126 * n[0]! + 0.7152 * n[1]! + 0.0722 * n[2]!
}
const contrast = (a: string, b: string) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x! + 0.05) / (y! + 0.05) }

describe('tokens e perfis', () => {
  it('tema base claro e escuro definem neutros e estados', () => {
    for (const k of ['--bg', '--surface', '--text', '--text-muted', '--danger', '--warn', '--ok', '--accent', '--on-accent', '--chart-1']) { expect(rootLight[k]).toBeTruthy(); expect(base.dark[k]).toBeTruthy() }
  })
  for (const p of PROFILES) {
    it(`perfil ${p}: variáveis completas e contraste AA`, () => {
      const light = block(p === 'assistente' ? 'html:root[data-perfil="assistente"]' : `[data-perfil="${p}"]`)
      for (const k of REQUIRED) expect(light[k], `${p} claro ${k}`).toBeTruthy()
      const themes = p === 'assistente' ? [{ ...light }] : [{ ...rootLight, ...light }, { ...base.dark, ...block(`:root[data-tema="escuro"][data-perfil="${p}"]`) }]
      for (const t of themes) {
        for (const k of REQUIRED) expect(t[k], `${p} ${k}`).toBeTruthy()
        expect(contrast(t['--accent'], t['--surface']), `${p}: acento × superfície`).toBeGreaterThanOrEqual(4.5)
        expect(contrast(t['--on-accent'], t['--accent']), `${p}: texto sobre acento`).toBeGreaterThanOrEqual(4.5)
        expect(contrast(t['--text'], t['--surface']), `${p}: texto`).toBeGreaterThanOrEqual(7)
        expect(contrast(t['--text-muted'], t['--surface']), `${p}: texto secundário`).toBeGreaterThanOrEqual(4.5)
        for (const s of ['--danger', '--warn', '--ok']) expect(contrast(t[s], t['--surface']), `${p}: ${s}`).toBeGreaterThanOrEqual(4.5)
      }
    })
  }
  it('o bloco escuro forçado é igual ao do @media (sem divergência)', () => {
    for (const p of PROFILES.filter((x) => x !== 'assistente')) {
      const forced = block(`:root[data-tema="escuro"][data-perfil="${p}"]`)
      const media = block(`:root:not([data-tema="claro"])[data-perfil="${p}"]`)
      expect(forced).toEqual(media)
    }
  })
})
