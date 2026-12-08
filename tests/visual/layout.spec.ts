import { expect, test, type Page } from '@playwright/test'

const PERFIS = ['rastreamento', 'entretenimento', 'arquivos', 'assistente', 'sistema']

async function semRolagemLateral(page: Page) {
  const { scroll, largura, culpados } = await page.evaluate(() => {
    const w = document.documentElement.clientWidth
    const culpados = [...document.querySelectorAll<HTMLElement>('body *')]
      .filter((el) => { const r = el.getBoundingClientRect(); return r.width > 0 && r.right > w + 1 && getComputedStyle(el).position !== 'fixed' })
      .filter((el) => !el.closest('.hl-rail, .pg-matrix, [data-rola]'))
      .slice(0, 5).map((el) => `${el.tagName.toLowerCase()}.${[...el.classList].join('.')}`)
    return { scroll: document.documentElement.scrollWidth, largura: w, culpados }
  })
  expect(scroll, `rolagem lateral (${scroll} > ${largura}): ${culpados.join(', ')}`).toBeLessThanOrEqual(largura)
}

for (const perfil of PERFIS) {
  test(`playground sem rolagem lateral · ${perfil}`, async ({ page }) => {
    await page.goto(`/?perfil=${perfil}`)
    await page.waitForSelector('#formatos')
    await semRolagemLateral(page)
  })
}

test('dica do botão do topo fica dentro da tela', async ({ page, isMobile }) => {
  test.skip(isMobile, 'no toque a dica só aparece ao segurar')
  await page.goto('/')
  const botao = page.locator('.hl-topbar-actions .hl-icon-button').last()
  await botao.hover()
  await page.waitForTimeout(600)
  const caixa = await botao.evaluate((el) => {
    const s = getComputedStyle(el, '::after'); const r = el.getBoundingClientRect()
    return { content: s.content, top: r.bottom + parseFloat(s.marginTop || '0'), right: r.right }
  })
  expect(caixa.content).not.toBe('none')
  expect(caixa.top).toBeGreaterThan(0)
  await semRolagemLateral(page)
})

test('Drawer aberto rola até o fim e não corta a tabela de itens', async ({ page }) => {
  await page.goto('/?detalhe')
  const corpo = page.locator('.hl-drawer .body')
  await expect(corpo).toBeVisible()
  const tabela = corpo.locator('.hl-table')
  const cortada = await tabela.evaluate((el) => el.scrollHeight > el.clientHeight + 1)
  expect(cortada, 'a tabela do Drawer encolheu e cortou linhas').toBe(false)
  await corpo.evaluate((el) => el.scrollTo(0, el.scrollHeight))
  await expect(corpo.getByText('Fim da lista de itens')).toBeInViewport()
})

test('barra inferior do celular não alarga a página', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'só no celular')
  await page.goto('/')
  const barra = await page.locator('.hl-rail').boundingBox()
  expect(barra!.width).toBeLessThanOrEqual(390)
  await semRolagemLateral(page)
})
