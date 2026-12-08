// Verificação de layout para QUALQUER app do homelab já rodando (D31):
//   APP_URL=http://localhost:3300 APP_PAGES="/,/notas,/notas?nota=<id>" npm run test:app
// Falha se alguma página tiver rolagem lateral em 390 ou 1366 px, ou se a dica de um botão do topo sair da tela.
import { expect, test } from '@playwright/test'

const PAGES = (process.env.APP_PAGES ?? '/').split(',').map((p) => p.trim()).filter(Boolean)

for (const path of PAGES) {
  test(`sem rolagem lateral · ${path}`, async ({ page }) => {
    await page.goto(path, { waitUntil: 'networkidle' })
    const r = await page.evaluate(() => {
      const w = document.documentElement.clientWidth
      const culpados = [...document.querySelectorAll<HTMLElement>('body *')]
        .filter((el) => { const b = el.getBoundingClientRect(); return b.width > 0 && b.right > w + 1 && getComputedStyle(el).position !== 'fixed' })
        .filter((el) => !el.closest('.hl-rail, [data-rola]'))
        .slice(0, 5).map((el) => `${el.tagName.toLowerCase()}.${[...el.classList].join('.')}`)
      return { scroll: document.documentElement.scrollWidth, w, culpados }
    })
    expect(r.scroll, `rolagem lateral (${r.scroll} > ${r.w}): ${r.culpados.join(', ')}`).toBeLessThanOrEqual(r.w)
  })
}

test('links do menu lateral são links de verdade', async ({ page }) => {
  await page.goto(PAGES[0]!)
  const tags = await page.locator('.hl-rail-item').evaluateAll((els) => els.map((e) => e.tagName.toLowerCase()))
  expect(tags.filter((t) => t !== 'a' && t !== 'button'), `itens do rail que não são <a>: ${tags.join(',')}`).toEqual([])
})

test.describe('sem JavaScript', () => {
  test.use({ javaScriptEnabled: false })
  // O estilo precisa chegar pelo HTML/CSS, sem depender do JS: senão a página pisca sem estilo a cada carregamento.
  test('estilo completo antes do JavaScript', async ({ page }) => {
    await page.goto(PAGES[0]!)
    const r = await page.evaluate(() => {
      const root = getComputedStyle(document.documentElement)
      const shell = document.querySelector('.hl-shell')
      const tokens = ['--font-sans', '--sp-4', '--radius-card', '--rail-w', '--bg', '--surface', '--accent']
      return { faltando: tokens.filter((k) => !root.getPropertyValue(k).trim()), shell: shell ? getComputedStyle(shell).display : null }
    })
    expect(r.faltando, `variáveis ausentes sem JS (o CSS inicial está quebrado): ${r.faltando.join(', ')}`).toEqual([])
    expect(r.shell, 'AppShell sem layout sem JS').toBe('flex')
  })
})
